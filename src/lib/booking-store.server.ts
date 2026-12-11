import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import path from 'path';
import { Booking, findConflicts, todayISO } from '@/lib/data';
import { createBookingId, createSeedBookings } from '@/lib/bookings';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'bookings.json');
const server = globalThis as typeof globalThis & { bokaNuStoreQueue?: Promise<void> };

function withStoreLock<T>(operation: () => Promise<T>): Promise<T> {
  const result = (server.bokaNuStoreQueue ?? Promise.resolve()).then(operation);
  // All route bundles in this Node process share the file. A failed operation
  // must release the next queued operation too.
  server.bokaNuStoreQueue = result.then(() => undefined, () => undefined);
  return result;
}

async function ensureStore(): Promise<Booking[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Booking[];
    if (!Array.isArray(parsed)) throw new Error('invalid');
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    const seed = createSeedBookings();
    await writeStore(seed);
    return seed;
  }
}

async function writeStore(bookings: Booking[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const temporaryFile = path.join(DATA_DIR, `.${randomUUID()}.tmp`);
  try {
    await fs.writeFile(temporaryFile, JSON.stringify(bookings, null, 2), 'utf8');
    await fs.rename(temporaryFile, DATA_FILE);
  } finally {
    await fs.rm(temporaryFile, { force: true });
  }
}

export function listBookings(): Promise<Booking[]> {
  return withStoreLock(ensureStore);
}

export function createBooking(input: Omit<Booking, 'id'>) {
  return withStoreLock(() => saveBooking(input));
}

async function saveBooking(
  input: Omit<Booking, 'id'>
): Promise<{ ok: true; booking: Booking } | { ok: false; error: string; conflicts?: Booking[] }> {
  if (!input.bookedBy?.trim()) {
    return { ok: false, error: 'Name is required so colleagues know who booked it.' };
  }
  if (!input.assetId || !input.date || !input.startTime || !input.duration) {
    return { ok: false, error: 'Date, time, and duration are required.' };
  }
  if (input.date < todayISO()) {
    return { ok: false, error: 'Past dates can’t be booked. Pick today or later.' };
  }

  const bookings = await ensureStore();
  const conflicts = findConflicts(
    bookings,
    input.assetId,
    input.date,
    input.startTime,
    Number(input.duration)
  );
  if (conflicts.length > 0) {
    return {
      ok: false,
      error: 'That slot overlaps an existing booking.',
      conflicts,
    };
  }

  const booking: Booking = {
    ...input,
    bookedBy: input.bookedBy.trim(),
    notes: (input.notes || '').trim(),
    duration: Number(input.duration),
    id: createBookingId(),
  };
  const next = [...bookings, booking];
  await writeStore(next);
  return { ok: true, booking };
}

export function deleteBooking(id: string) {
  return withStoreLock(() => removeBooking(id));
}

async function removeBooking(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const bookings = await ensureStore();
  const next = bookings.filter((b) => b.id !== id);
  if (next.length === bookings.length) {
    return { ok: false, error: 'Booking not found.' };
  }
  await writeStore(next);
  return { ok: true };
}

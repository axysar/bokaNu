import { promises as fs } from 'fs';
import path from 'path';
import { Booking, findConflicts, todayISO } from '@/lib/data';
import { createBookingId, createSeedBookings } from '@/lib/bookings';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'bookings.json');

async function ensureStore(): Promise<Booking[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Booking[];
    if (!Array.isArray(parsed)) throw new Error('invalid');
    return parsed;
  } catch {
    const seed = createSeedBookings();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(seed, null, 2), 'utf8');
    return seed;
  }
}

async function writeStore(bookings: Booking[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(bookings, null, 2), 'utf8');
}

export async function listBookings(): Promise<Booking[]> {
  return ensureStore();
}

export async function createBooking(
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

export async function deleteBooking(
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

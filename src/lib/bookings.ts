import { Booking, addDaysISO, todayISO } from './data';

const STORAGE_KEY = 'bokanu-bookings-v2';

/** Seed bookings anchored to "today" so the calendar is never an empty graveyard. */
export function createSeedBookings(): Booking[] {
  const today = todayISO();
  return [
    {
      id: 'b1',
      assetId: '1',
      bookedBy: 'Alice Chen',
      date: today,
      startTime: '09:00',
      duration: 60,
      notes: '',
    },
    {
      id: 'b2',
      assetId: '3',
      bookedBy: 'Bob Smith',
      date: today,
      startTime: '14:00',
      duration: 120,
      notes: 'Board presentation',
    },
    {
      id: 'b3',
      assetId: '9',
      bookedBy: 'Carol Davis',
      date: today,
      startTime: '10:00',
      duration: 240,
      notes: 'Client demo',
    },
    {
      id: 'b4',
      assetId: '11',
      bookedBy: 'David Kim',
      date: addDaysISO(today, 1),
      startTime: '08:00',
      duration: 480,
      notes: 'Delivery run',
    },
    {
      id: 'b5',
      assetId: '6',
      bookedBy: 'Eva Johansson',
      date: today,
      startTime: '09:00',
      duration: 480,
      notes: '',
    },
    {
      id: 'b6',
      assetId: '13',
      bookedBy: 'Farid Hassan',
      date: today,
      startTime: '07:00',
      duration: 480,
      notes: '',
    },
    {
      id: 'b7',
      assetId: '2',
      bookedBy: 'Grace Lee',
      date: addDaysISO(today, 1),
      startTime: '11:00',
      duration: 60,
      notes: 'Standup',
    },
    {
      id: 'b8',
      assetId: '4',
      bookedBy: 'Hans Müller',
      date: addDaysISO(today, 1),
      startTime: '15:00',
      duration: 30,
      notes: 'Quick call',
    },
    {
      id: 'b9',
      assetId: '12',
      bookedBy: 'Ingrid Olsen',
      date: addDaysISO(today, 2),
      startTime: '12:00',
      duration: 120,
      notes: 'Lunch errand',
    },
    {
      id: 'b10',
      assetId: '1',
      bookedBy: 'Johan Berg',
      date: addDaysISO(today, 2),
      startTime: '09:00',
      duration: 60,
      notes: '',
    },
  ];
}

/** @deprecated Use createSeedBookings() — kept for any static imports during migration. */
export const MOCK_BOOKINGS: Booking[] = createSeedBookings();

export function loadBookings(): Booking[] {
  if (typeof window === 'undefined') return createSeedBookings();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedBookings();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as Booking[];
    if (!Array.isArray(parsed)) return createSeedBookings();
    return parsed;
  } catch {
    return createSeedBookings();
  }
}

export function saveBookings(bookings: Booking[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

export function createBookingId(): string {
  return `b-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getBookingsForAsset(bookings: Booking[], assetId: string): Booking[] {
  return bookings.filter((b) => b.assetId === assetId);
}

export function getBookingsForDate(bookings: Booking[], date: string): Booking[] {
  return bookings.filter((b) => b.date === date);
}

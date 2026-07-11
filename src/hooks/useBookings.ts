'use client';

import { useCallback, useEffect, useState } from 'react';
import { Booking } from '@/lib/data';
import {
  BOOKINGS_CHANGED_EVENT,
  STORAGE_KEY,
  createBookingId,
  loadBookings,
  saveBookings,
} from '@/lib/bookings';

export function useBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setBookings(loadBookings());
    setReady(true);

    const refresh = () => setBookings(loadBookings());
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) refresh();
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener(BOOKINGS_CHANGED_EVENT, refresh);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(BOOKINGS_CHANGED_EVENT, refresh);
    };
  }, []);

  const persist = useCallback((next: Booking[]) => {
    setBookings(next);
    saveBookings(next);
  }, []);

  const addBooking = useCallback(
    (input: Omit<Booking, 'id'>) => {
      const booking: Booking = { ...input, id: createBookingId() };
      persist([...loadBookings(), booking]);
      return booking;
    },
    [persist]
  );

  const cancelBooking = useCallback(
    (id: string) => {
      persist(loadBookings().filter((b) => b.id !== id));
    },
    [persist]
  );

  return { bookings, ready, addBooking, cancelBooking };
}

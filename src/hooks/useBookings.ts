'use client';

import { useCallback, useEffect, useState } from 'react';
import { Booking } from '@/lib/data';
import {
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

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'bokanu-bookings-v2') {
        setBookings(loadBookings());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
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

  const resetToSeed = useCallback(() => {
    localStorage.removeItem('bokanu-bookings-v2');
    const seed = loadBookings();
    setBookings(seed);
  }, []);

  return { bookings, ready, addBooking, cancelBooking, resetToSeed };
}

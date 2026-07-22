'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Booking } from '@/lib/data';
import {
  BOOKINGS_CHANGED_EVENT,
  STORAGE_KEY,
  createBookingId,
  loadBookings,
  saveBookings,
} from '@/lib/bookings';

export type BookingSource = 'shared' | 'local';

type BookingsContextValue = {
  bookings: Booking[];
  ready: boolean;
  source: BookingSource;
  syncError: string;
  addBooking: (input: Omit<Booking, 'id'>) => Promise<Booking>;
  cancelBooking: (id: string) => Promise<void>;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

const POLL_MS = 5000;

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);
  const [source, setSource] = useState<BookingSource>('local');
  const [syncError, setSyncError] = useState('');
  const sourceRef = useRef<BookingSource>('local');

  const applyLocal = useCallback((next: Booking[]) => {
    setBookings(next);
    saveBookings(next);
  }, []);

  const refreshFromApi = useCallback(async () => {
    const res = await fetch('/api/bookings', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load shared board');
    const data = (await res.json()) as { bookings: Booking[] };
    setBookings(data.bookings);
    saveBookings(data.bookings);
    setSource('shared');
    sourceRef.current = 'shared';
    setSyncError('');
    return data.bookings;
  }, []);

  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      try {
        await refreshFromApi();
      } catch {
        if (!cancelled) {
          setBookings(loadBookings());
          setSource('local');
          sourceRef.current = 'local';
          setSyncError('Shared board unreachable — using this browser only.');
        }
      } finally {
        if (!cancelled) setReady(true);
      }
    };

    boot();

    const onFocus = () => {
      if (sourceRef.current === 'shared') {
        refreshFromApi().catch(() => undefined);
      }
    };

    const poll = setInterval(() => {
      if (document.visibilityState === 'visible' && sourceRef.current === 'shared') {
        refreshFromApi().catch(() => undefined);
      }
    }, POLL_MS);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && sourceRef.current === 'local') {
        setBookings(loadBookings());
      }
    };
    const onLocal = () => {
      if (sourceRef.current === 'local') setBookings(loadBookings());
    };

    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onStorage);
    window.addEventListener(BOOKINGS_CHANGED_EVENT, onLocal);

    return () => {
      cancelled = true;
      clearInterval(poll);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(BOOKINGS_CHANGED_EVENT, onLocal);
    };
  }, [refreshFromApi]);

  const addBooking = useCallback(
    async (input: Omit<Booking, 'id'>) => {
      if (sourceRef.current === 'shared') {
        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not save booking.');
        }
        await refreshFromApi();
        return data.booking as Booking;
      }

      const booking: Booking = { ...input, id: createBookingId() };
      applyLocal([...loadBookings(), booking]);
      return booking;
    },
    [applyLocal, refreshFromApi]
  );

  const cancelBooking = useCallback(
    async (id: string) => {
      if (sourceRef.current === 'shared') {
        const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || 'Could not cancel booking.');
        }
        await refreshFromApi();
        return;
      }
      applyLocal(loadBookings().filter((b) => b.id !== id));
    },
    [applyLocal, refreshFromApi]
  );

  const value = useMemo(
    () => ({ bookings, ready, source, syncError, addBooking, cancelBooking }),
    [bookings, ready, source, syncError, addBooking, cancelBooking]
  );

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
}

export function useBookings() {
  const ctx = useContext(BookingsContext);
  if (!ctx) {
    throw new Error('useBookings must be used within BookingsProvider');
  }
  return ctx;
}

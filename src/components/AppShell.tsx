'use client';

import { BookingsProvider, useBookings } from '@/hooks/useBookings';
import { ReactNode } from 'react';

function Banner() {
  const { ready, source, syncError } = useBookings();
  if (!ready) return null;

  if (source === 'shared') {
    return (
      <div className="mb-6 rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] px-4 py-2 text-center text-xs font-medium text-pine-800 ring-1 ring-pine-100">
        Shared board — everyone on this server sees the same bookings.
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-[var(--radius-md)] bg-[var(--color-caution-soft)] px-4 py-2 text-center text-xs font-medium text-[var(--color-caution)] ring-1 ring-amber-100">
      {syncError || 'Local-only mode — start the app server to share across devices.'}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <BookingsProvider>
      <Banner />
      {children}
    </BookingsProvider>
  );
}

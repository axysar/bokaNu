'use client';

import { Fragment, useMemo, useState } from 'react';
import Link from 'next/link';
import { AssetType, getAssetById, TYPE_CONFIG, toISODate } from '@/lib/data';
import { TypeFilter } from '@/components/TypeFilter';
import { LoadingBlock } from '@/components/States';
import { Button } from '@/components/Button';
import { useBookings } from '@/hooks/useBookings';

const HOURS = Array.from({ length: 13 }, (_, i) => i + 7);

function getWeekDates(offset: number = 0): string[] {
  const today = new Date();
  const monday = new Date(today);
  const day = today.getDay();
  const toMonday = day === 0 ? -6 : 1 - day;
  monday.setDate(today.getDate() + toMonday + offset * 7);
  monday.setHours(12, 0, 0, 0);

  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return toISODate(d);
  });
}

function formatDay(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' });
}

export default function CalendarPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [typeFilter, setTypeFilter] = useState<AssetType | 'all'>('all');
  const weekDates = useMemo(() => getWeekDates(weekOffset), [weekOffset]);
  const { bookings, ready } = useBookings();
  const today = toISODate(new Date());

  const getSlotBookings = (dateStr: string, hour: number) => {
    return bookings.filter((b) => {
      if (b.date !== dateStr) return false;
      const bHour = parseInt(b.startTime.split(':')[0], 10);
      const endHour = bHour + Math.ceil(b.duration / 60);
      if (hour < bHour || hour >= endHour) return false;
      if (typeFilter !== 'all') {
        const asset = getAssetById(b.assetId);
        if (asset?.type !== typeFilter) return false;
      }
      return true;
    });
  };

  const weekBookingCount = useMemo(
    () => bookings.filter((b) => weekDates.includes(b.date)).length,
    [bookings, weekDates]
  );

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[var(--color-text)]">Calendar</h1>
          <p className="mt-1 text-[var(--color-text-muted)]">
            Week view of shared bookings. Click an empty hour to start a booking.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="!px-3" onClick={() => setWeekOffset(weekOffset - 1)}>
            ← Prev
          </Button>
          <Button onClick={() => setWeekOffset(0)}>Today</Button>
          <Button variant="secondary" className="!px-3" onClick={() => setWeekOffset(weekOffset + 1)}>
            Next →
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <TypeFilter value={typeFilter} onChange={setTypeFilter} size="sm" />
      </div>

      {!ready ? (
        <LoadingBlock label="Loading calendar" />
      ) : (
        <>
          {weekBookingCount === 0 ? (
            <p className="mb-4 text-sm text-[var(--color-text-muted)]">
              No bookings this week yet — pick a slot below or{' '}
              <Link href="/#assets" className="font-medium text-pine-700 underline-offset-4 hover:underline">
                browse assets
              </Link>
              .
            </p>
          ) : null}
          <div className="overflow-x-auto rounded-[var(--radius-lg)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]">
            <div className="grid min-w-[700px] grid-cols-[60px_repeat(5,1fr)]">
              <div className="border-b border-[var(--color-border)] p-2" />
              {weekDates.map((d) => (
                <div
                  key={d}
                  className={`border-b border-[var(--color-border)] p-3 text-center text-sm font-semibold ${
                    d === today ? 'bg-pine-50 text-pine-800' : 'text-[var(--color-text)]'
                  }`}
                >
                  {formatDay(d)}
                </div>
              ))}

              {HOURS.map((hour) => (
                <Fragment key={`row-${hour}`}>
                  <div className="border-r border-[var(--color-border)]/60 px-2 py-2 text-right text-xs text-[var(--color-text-muted)]">
                    {String(hour).padStart(2, '0')}:00
                  </div>
                  {weekDates.map((dateStr) => {
                    const slotBookings = getSlotBookings(dateStr, hour);
                    const time = `${String(hour).padStart(2, '0')}:00`;
                    const canBook = dateStr >= today && slotBookings.length === 0;
                    return (
                      <div
                        key={`${dateStr}-${hour}`}
                        className={`min-h-[42px] border-b border-r border-[var(--color-border)]/60 p-1 transition-colors ${
                          slotBookings.length > 0 ? 'bg-pine-50/80' : 'hover:bg-mist-100/60'
                        }`}
                      >
                        {slotBookings.map((b) => {
                          const asset = getAssetById(b.assetId);
                          const tc = asset ? TYPE_CONFIG[asset.type] : null;
                          return (
                            <div
                              key={b.id}
                              title={`${asset?.name || 'Asset'} — ${b.bookedBy}`}
                              className={`mb-0.5 truncate rounded px-1.5 py-0.5 text-[10px] font-medium leading-tight ${
                                tc ? `${tc.bg} ${tc.color}` : 'bg-pine-100 text-pine-800'
                              }`}
                            >
                              {asset?.name?.split(' ').slice(0, 2).join(' ')} · {b.bookedBy.split(' ')[0]}
                            </div>
                          );
                        })}
                        {canBook ? (
                          <Link
                            href={`/?date=${dateStr}&time=${encodeURIComponent(time)}#assets`}
                            className="block h-full min-h-[28px] rounded text-[10px] text-transparent hover:bg-pine-50 hover:text-pine-700"
                            title={`Book something at ${time}`}
                          >
                            + Book
                          </Link>
                        ) : null}
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
          <p className="mt-3 text-xs text-[var(--color-text-muted)]">
            Tip: empty slots link home so you can pick which asset to reserve for that hour.
          </p>
        </>
      )}
    </>
  );
}

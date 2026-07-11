'use client';

import { useMemo, useState } from 'react';
import { AssetType, formatDuration, formatFriendlyDate, getAssetById, TYPE_CONFIG } from '@/lib/data';
import { TypeFilter } from '@/components/TypeFilter';
import { AssetMark } from '@/components/AssetMark';
import { useBookings } from '@/hooks/useBookings';

export default function BookingsPage() {
  const { bookings, ready, cancelBooking } = useBookings();
  const [filter, setFilter] = useState<AssetType | 'all'>('all');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const list =
      filter === 'all'
        ? bookings
        : bookings.filter((b) => getAssetById(b.assetId)?.type === filter);
    return [...list].sort((a, b) => {
      const d = a.date.localeCompare(b.date);
      if (d !== 0) return d;
      return a.startTime.localeCompare(b.startTime);
    });
  }, [bookings, filter]);

  return (
    <>
      <h1 className="font-display text-3xl font-semibold text-ink-900">Bookings</h1>
      <p className="mt-1 mb-6 text-ink-600">
        Everyone can see and cancel — leave a name when you book so the board stays trustworthy.
      </p>

      <div className="mb-8">
        <TypeFilter value={filter} onChange={setFilter} />
      </div>

      {!ready ? (
        <p className="py-16 text-center text-ink-600">Loading bookings…</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl bg-white/70 py-20 text-center ring-1 ring-ink-100">
          <p className="font-display text-2xl text-ink-800">Quiet day.</p>
          <p className="mt-2 text-ink-600">No bookings match this filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => {
            const asset = getAssetById(b.assetId);
            const tc = asset ? TYPE_CONFIG[asset.type] : null;
            const confirming = confirmId === b.id;

            return (
              <div
                key={b.id}
                className="flex flex-col gap-4 rounded-2xl bg-white/85 px-5 py-4 shadow-soft ring-1 ring-ink-100 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  {asset ? (
                    <AssetMark asset={asset} size="sm" />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist-100 text-sm">
                      ?
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-ink-900">{asset?.name || 'Unknown asset'}</div>
                    <div className="mt-0.5 text-sm text-ink-600">
                      {b.bookedBy} · {formatFriendlyDate(b.date)} · {b.startTime} (
                      {formatDuration(b.duration)})
                    </div>
                    {b.notes ? (
                      <div className="mt-1 text-xs italic text-ink-600/80">&ldquo;{b.notes}&rdquo;</div>
                    ) : null}
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  {tc && (
                    <span
                      className={`hidden rounded-md px-2.5 py-1 text-xs font-semibold sm:inline-block ${tc.bg} ${tc.color}`}
                    >
                      {tc.label}
                    </span>
                  )}
                  {confirming ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          cancelBooking(b.id);
                          setConfirmId(null);
                        }}
                        className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                      >
                        Yes, cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="rounded-lg px-3 py-1.5 text-xs font-medium text-ink-600 ring-1 ring-ink-100 hover:bg-mist-100"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(b.id)}
                      className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-700 ring-1 ring-red-200 transition hover:bg-red-50"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

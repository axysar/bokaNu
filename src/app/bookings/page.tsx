'use client';

import { useMemo, useState } from 'react';
import {
  AssetType,
  formatDuration,
  formatFriendlyDate,
  getAssetById,
  TYPE_CONFIG,
} from '@/lib/data';
import { TypeFilter } from '@/components/TypeFilter';
import { AssetMark } from '@/components/AssetMark';
import { Button } from '@/components/Button';
import { EmptyState, LoadingBlock } from '@/components/States';
import { useBookings } from '@/hooks/useBookings';

function toCsv(rows: string[][]): string {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const v = cell.replace(/"/g, '""');
          return /[",\n]/.test(v) ? `"${v}"` : v;
        })
        .join(',')
    )
    .join('\n');
}

export default function BookingsPage() {
  const { bookings, ready, cancelBooking, source } = useBookings();
  const [filter, setFilter] = useState<AssetType | 'all'>('all');
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState('');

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

  const exportCsv = () => {
    const rows = [
      ['id', 'asset', 'type', 'bookedBy', 'date', 'startTime', 'durationMin', 'notes'],
      ...filtered.map((b) => {
        const asset = getAssetById(b.assetId);
        return [
          b.id,
          asset?.name || b.assetId,
          asset?.type || '',
          b.bookedBy,
          b.date,
          b.startTime,
          String(b.duration),
          b.notes || '',
        ];
      }),
    ];
    const blob = new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bokanu-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[var(--color-text)]">Bookings</h1>
          <p className="mt-1 text-[var(--color-text-muted)]">
            Everyone can see and cancel. Leave a clear name when you book so the board stays trustworthy.
          </p>
        </div>
        <Button variant="secondary" onClick={exportCsv} disabled={!ready || filtered.length === 0}>
          Export CSV
        </Button>
      </div>

      <div className="mb-8">
        <TypeFilter value={filter} onChange={setFilter} />
      </div>

      {error ? (
        <p className="mb-4 text-sm text-[var(--color-danger)]" role="alert">
          {error}
        </p>
      ) : null}

      {!ready ? (
        <LoadingBlock label="Loading bookings" />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={filter === 'all' ? 'Quiet board' : 'Nothing in this filter'}
          body={
            filter === 'all'
              ? 'No bookings yet. Reserve a room, desk, or piece of gear to put the first mark on the board.'
              : 'Try another type, or book something in this category.'
          }
          actionHref="/#assets"
          actionLabel="Book something"
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => {
            const asset = getAssetById(b.assetId);
            const tc = asset ? TYPE_CONFIG[asset.type] : null;
            const confirming = confirmId === b.id;

            return (
              <div
                key={b.id}
                className="flex flex-col gap-4 rounded-[var(--radius-lg)] bg-[var(--color-surface)] px-5 py-4 shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  {asset ? (
                    <AssetMark asset={asset} size="sm" />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-sm">
                      ?
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-[var(--color-text)]">
                      {asset?.name || 'Unknown asset'}
                    </div>
                    <div className="mt-0.5 text-sm text-[var(--color-text-muted)]">
                      {b.bookedBy} · {formatFriendlyDate(b.date)} · {b.startTime} (
                      {formatDuration(b.duration)})
                    </div>
                    {b.notes ? (
                      <div className="mt-1 text-xs italic text-[var(--color-text-muted)]">
                        &ldquo;{b.notes}&rdquo;
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  {tc && (
                    <span
                      className={`hidden rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-semibold sm:inline-block ${tc.bg} ${tc.color}`}
                    >
                      {tc.label}
                    </span>
                  )}
                  {confirming ? (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="danger"
                        className="!px-3 !py-1.5 text-xs"
                        onClick={async () => {
                          setError('');
                          try {
                            await cancelBooking(b.id);
                            setConfirmId(null);
                          } catch (err) {
                            setError(err instanceof Error ? err.message : 'Cancel failed.');
                          }
                        }}
                      >
                        Yes, cancel
                      </Button>
                      <Button
                        variant="ghost"
                        className="!px-3 !py-1.5 text-xs"
                        onClick={() => setConfirmId(null)}
                      >
                        Keep
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      className="!px-3 !py-1.5 text-xs text-[var(--color-danger)]"
                      onClick={() => setConfirmId(b.id)}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-6 text-xs text-[var(--color-text-muted)]">
        Source: {source === 'shared' ? 'shared server store' : 'this browser only'}
      </p>
    </>
  );
}

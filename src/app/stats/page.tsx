'use client';

import { ASSETS, AssetType, TYPE_CONFIG, formatDuration, todayISO } from '@/lib/data';
import { useBookings } from '@/hooks/useBookings';
import { LoadingBlock } from '@/components/States';

function StatBlock({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]">
      <div className="text-sm font-medium text-[var(--color-text-muted)]">{label}</div>
      <div className="mt-1.5 font-display text-3xl font-semibold text-[var(--color-text)]">{value}</div>
      {sub ? <div className="mt-1 text-xs text-[var(--color-text-muted)]">{sub}</div> : null}
    </div>
  );
}

export default function StatsPage() {
  const { bookings, ready, source } = useBookings();
  const today = todayISO();
  const totalAssets = ASSETS.length;
  const totalBookings = bookings.length;
  const todayCount = bookings.filter((b) => b.date === today).length;
  const uniqueBookers = new Set(bookings.map((b) => b.bookedBy.trim().toLowerCase())).size;

  const typeGroups = ASSETS.reduce<Record<string, number>>((acc, a) => {
    acc[a.type] = (acc[a.type] || 0) + 1;
    return acc;
  }, {});

  const bookingsByType = bookings.reduce<Record<string, number>>((acc, b) => {
    const asset = ASSETS.find((a) => a.id === b.assetId);
    if (asset) acc[asset.type] = (acc[asset.type] || 0) + 1;
    return acc;
  }, {});

  const avgDuration =
    totalBookings === 0
      ? 0
      : Math.round(bookings.reduce((sum, b) => sum + b.duration, 0) / totalBookings);

  const busiestAsset = ASSETS.map((a) => ({
    asset: a,
    count: bookings.filter((b) => b.assetId === a.id).length,
  })).sort((a, b) => b.count - a.count)[0];

  return (
    <>
      <h1 className="font-display text-3xl font-semibold text-[var(--color-text)]">Stats</h1>
      <p className="mt-1 mb-8 text-[var(--color-text-muted)]">
        A quiet pulse check — what’s actually being reserved, not vanity badges.
      </p>

      {!ready ? (
        <LoadingBlock label="Loading stats" />
      ) : (
        <>
          <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatBlock label="Assets" value={String(totalAssets)} />
            <StatBlock
              label="Bookings stored"
              value={String(totalBookings)}
              sub={source === 'shared' ? 'Shared server store' : 'This browser only'}
            />
            <StatBlock label="Today" value={String(todayCount)} sub="Starting on this date" />
            <StatBlock label="Avg duration" value={formatDuration(avgDuration || 0)} />
          </div>

          <div className="mb-10 grid gap-4 sm:grid-cols-2">
            <StatBlock label="People on the board" value={String(uniqueBookers)} sub="Unique names" />
            <StatBlock
              label="Most booked"
              value={busiestAsset?.count ? busiestAsset.asset.name : '—'}
              sub={busiestAsset?.count ? `${busiestAsset.count} bookings` : 'No bookings yet'}
            />
          </div>

          <h2 className="mb-4 font-display text-xl font-semibold text-[var(--color-text)]">Demand by type</h2>
          <div className="space-y-3">
            {Object.entries(typeGroups).map(([type, count]) => {
              const tc = TYPE_CONFIG[type as AssetType];
              const bookCount = bookingsByType[type] || 0;
              const pct = totalBookings > 0 ? Math.round((bookCount / totalBookings) * 100) : 0;
              return (
                <div
                  key={type}
                  className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] px-6 py-4 shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className={`font-semibold ${tc.color}`}>{tc.label}</span>
                    <span className="text-sm text-[var(--color-text-muted)]">
                      {count} assets · {bookCount} bookings
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[var(--color-primary-soft)]">
                    <div
                      className="h-2 rounded-full bg-pine-600 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 text-xs text-[var(--color-text-muted)]">{pct}% of bookings</div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

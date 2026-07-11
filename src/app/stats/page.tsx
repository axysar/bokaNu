'use client';

import { ASSETS, AssetType, TYPE_CONFIG, formatDuration, todayISO } from '@/lib/data';
import { useBookings } from '@/hooks/useBookings';

function StatBlock({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-white/85 p-6 shadow-soft ring-1 ring-ink-100">
      <div className="text-sm font-medium text-ink-600">{label}</div>
      <div className="mt-1.5 font-display text-3xl font-semibold text-ink-900">{value}</div>
      {sub ? <div className="mt-1 text-xs text-ink-600/70">{sub}</div> : null}
    </div>
  );
}

export default function StatsPage() {
  const { bookings, ready } = useBookings();
  const today = todayISO();
  const totalAssets = ASSETS.length;
  const totalBookings = bookings.length;
  const todayCount = bookings.filter((b) => b.date === today).length;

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

  return (
    <>
      <h1 className="font-display text-3xl font-semibold text-ink-900">Stats</h1>
      <p className="mt-1 mb-8 text-ink-600">
        A quiet pulse check — what’s actually being reserved, not vanity badges.
      </p>

      {!ready ? (
        <p className="py-16 text-center text-ink-600">Loading…</p>
      ) : (
        <>
          <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatBlock label="Assets" value={String(totalAssets)} />
            <StatBlock label="Bookings stored" value={String(totalBookings)} sub="Local to this browser" />
            <StatBlock label="Today" value={String(todayCount)} sub="Starting on this date" />
            <StatBlock label="Avg duration" value={formatDuration(avgDuration || 0)} />
          </div>

          <h2 className="mb-4 font-display text-xl font-semibold text-ink-900">Demand by type</h2>
          <div className="space-y-3">
            {Object.entries(typeGroups).map(([type, count]) => {
              const tc = TYPE_CONFIG[type as AssetType];
              const bookCount = bookingsByType[type] || 0;
              const pct = totalBookings > 0 ? Math.round((bookCount / totalBookings) * 100) : 0;
              return (
                <div
                  key={type}
                  className="rounded-2xl bg-white/85 px-6 py-4 shadow-soft ring-1 ring-ink-100"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className={`font-semibold ${tc.color}`}>{tc.label}</span>
                    <span className="text-sm text-ink-600">
                      {count} assets · {bookCount} bookings
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-mist-100">
                    <div
                      className="h-2 rounded-full bg-pine-600 transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 text-xs text-ink-600/70">{pct}% of bookings</div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

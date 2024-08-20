'use client';

import { ASSETS, TYPE_CONFIG, AssetType } from '@/lib/data';
import { MOCK_BOOKINGS } from '@/lib/bookings';

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="text-sm text-gray-500 font-medium">{label}</div>
      <div className="text-3xl font-bold mt-1.5 text-gray-900">{value}</div>
      {sub && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
    </div>
  );
}

export default function StatsPage() {
  const totalAssets = ASSETS.length;
  const totalBookings = MOCK_BOOKINGS.length;

  const typeGroups = ASSETS.reduce<Record<string, number>>((acc, a) => {
    acc[a.type] = (acc[a.type] || 0) + 1;
    return acc;
  }, {});

  const bookingsByType = MOCK_BOOKINGS.reduce<Record<string, number>>((acc, b) => {
    const asset = ASSETS.find((a) => a.id === b.assetId);
    if (asset) acc[asset.type] = (acc[asset.type] || 0) + 1;
    return acc;
  }, {});

  const avgDuration = Math.round(
    MOCK_BOOKINGS.reduce((sum, b) => sum + b.duration, 0) / MOCK_BOOKINGS.length
  );

  return (
    <>
      <h1 className="text-3xl font-bold">Stats</h1>
      <p className="text-gray-500 mt-1 mb-8">Overview of all assets and bookings.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Assets" value={String(totalAssets)} />
        <StatCard label="Total Bookings" value={String(totalBookings)} />
        <StatCard label="Avg Duration" value={`${avgDuration}m`} />
        <StatCard label="Asset Types" value={String(Object.keys(typeGroups).length)} />
      </div>

      <h2 className="text-xl font-bold mb-4">By Type</h2>
      <div className="space-y-3">
        {Object.entries(typeGroups).map(([type, count]) => {
          const tc = TYPE_CONFIG[type as AssetType];
          const bookCount = bookingsByType[type] || 0;
          const pct = totalBookings > 0 ? Math.round((bookCount / totalBookings) * 100) : 0;
          return (
            <div key={type} className="bg-white rounded-2xl border border-gray-100 px-6 py-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className={`font-semibold ${tc.color}`}>{tc.label}</span>
                <span className="text-sm text-gray-500">{count} assets · {bookCount} bookings</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-brand-500 h-2 rounded-full transition-all duration-500"
                     style={{ width: `${pct}%` }} />
              </div>
              <div className="text-xs text-gray-400 mt-1">{pct}% of bookings</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

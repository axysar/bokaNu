'use client';

import { MOCK_BOOKINGS } from '@/lib/bookings';
import { getAssetById, TYPE_CONFIG } from '@/lib/data';

export default function BookingsPage() {

  return (
    <>
      <h1 className="text-3xl font-bold">Recent Bookings</h1>
      <p className="text-gray-500 mt-1 mb-8">All bookings across every asset type.</p>

      <div className="space-y-3">
        {MOCK_BOOKINGS.map((b) => {
          const asset = getAssetById(b.assetId);
          const tc = asset ? TYPE_CONFIG[asset.type] : null;

          return (
            <div key={b.id} className="flex items-center justify-between bg-white rounded-2xl
                                        border border-gray-100 px-6 py-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="text-2xl">{asset?.icon || '📦'}</div>
                <div>
                  <div className="font-semibold">{asset?.name || 'Unknown'}</div>
                  <div className="text-sm text-gray-500 mt-0.5">
                    {b.bookedBy} · {b.date} · {b.startTime} ({b.duration}min)
                  </div>
                  {b.notes && (
                    <div className="text-xs text-gray-400 mt-1 italic">"{b.notes}"</div>
                  )}
                </div>
              </div>
              {tc && (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tc.bg} ${tc.color}`}>
                  {tc.label}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

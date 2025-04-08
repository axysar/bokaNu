'use client';

import { useState } from 'react';
import { MOCK_BOOKINGS } from '@/lib/bookings';
import { getAssetById, TYPE_CONFIG, AssetType } from '@/lib/data';

type Filter = 'all' | AssetType;

export default function BookingsPage() {
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = filter === 'all'
    ? bookings
    : bookings.filter((b) => {
        const asset = getAssetById(b.assetId);
        return asset?.type === filter;
      });

  const handleCancel = (id: string) => {
    setBookings(bookings.filter((b) => b.id !== id));
  };

  const FILTERS: Filter[] = ['all', 'room', 'desk', 'equipment', 'vehicle', 'parking'];

  return (
    <>
      <h1 className="text-3xl font-bold">All Bookings</h1>
      <p className="text-gray-500 mt-1 mb-6">Manage and view all reservations.</p>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filter === f
                ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
            }`}>
            {f === 'all' ? 'All' : TYPE_CONFIG[f].label}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <div className="text-4xl mb-3">📭</div>
          <p>No bookings found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => {
            const asset = getAssetById(b.assetId);
            const tc = asset ? TYPE_CONFIG[asset.type] : null;

            return (
              <div key={b.id} className="flex items-center justify-between bg-white rounded-2xl
                                          border border-gray-100 px-6 py-5 shadow-sm
                                          hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl
                                  bg-gray-50 text-2xl flex-shrink-0">
                    {asset?.icon || '📦'}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{asset?.name || 'Unknown'}</div>
                    <div className="text-sm text-gray-500 mt-0.5">
                      {b.bookedBy} · {b.date} · {b.startTime} ({b.duration}min)
                    </div>
                    {b.notes && (
                      <div className="text-xs text-gray-400 mt-1 italic">"{b.notes}"</div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {tc && (
                    <span className={`hidden sm:inline-block px-3 py-1 rounded-full text-xs font-semibold ${tc.bg} ${tc.color}`}>
                      {tc.label}
                    </span>
                  )}
                  <button onClick={() => handleCancel(b.id)}
                    className="px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200
                               hover:bg-red-50 rounded-lg transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

'use client';

import { useState, useMemo } from 'react';
import { MOCK_BOOKINGS, getBookingsForDate } from '@/lib/bookings';
import { getAssetById, ASSETS, AssetType, TYPE_CONFIG } from '@/lib/data';

const HOURS = Array.from({ length: 13 }, (_, i) => i + 7);

function getWeekDates(offset: number = 0): string[] {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - today.getDay() + 1 + offset * 7);

  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
}

function formatDay(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return `${days[d.getDay()]} ${d.getDate()}`;
}

export default function CalendarPage() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [typeFilter, setTypeFilter] = useState<AssetType | 'all'>('all');
  const weekDates = useMemo(() => getWeekDates(weekOffset), [weekOffset]);

  const getSlotBookings = (dateStr: string, hour: number) => {
    return MOCK_BOOKINGS.filter((b) => {
      if (b.date !== dateStr) return false;
      const bHour = parseInt(b.startTime.split(':')[0]);
      const endHour = bHour + Math.ceil(b.duration / 60);
      if (hour < bHour || hour >= endHour) return false;
      if (typeFilter !== 'all') {
        const asset = getAssetById(b.assetId);
        if (asset?.type !== typeFilter) return false;
      }
      return true;
    });
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Calendar</h1>
          <p className="text-gray-500 mt-1">Weekly view of all bookings.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setWeekOffset(weekOffset - 1)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm hover:bg-gray-50">
            ← Prev
          </button>
          <button onClick={() => setWeekOffset(0)}
            className="px-4 py-2 bg-brand-600 text-white rounded-xl text-sm font-medium">
            Today
          </button>
          <button onClick={() => setWeekOffset(weekOffset + 1)}
            className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm hover:bg-gray-50">
            Next →
          </button>
        </div>
      </div>

      {/* Type filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(['all', 'room', 'desk', 'equipment', 'vehicle', 'parking'] as const).map((t) => (
          <button key={t} onClick={() => setTypeFilter(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              typeFilter === t
                ? 'bg-brand-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-brand-300'
            }`}>
            {t === 'all' ? 'All types' : TYPE_CONFIG[t].label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
        <div className="grid grid-cols-[60px_repeat(5,1fr)] min-w-[700px]">
          {/* Day headers */}
          <div className="border-b border-gray-100 p-2" />
          {weekDates.map((d) => (
            <div key={d} className="border-b border-gray-100 p-3 text-center text-sm font-semibold text-gray-700">
              {formatDay(d)}
            </div>
          ))}

          {/* Time rows */}
          {HOURS.map((hour) => (
            <>
              <div key={`h-${hour}`} className="px-2 py-2 text-xs text-gray-400 text-right border-r border-gray-50">
                {String(hour).padStart(2, '0')}:00
              </div>
              {weekDates.map((dateStr) => {
                const slotBookings = getSlotBookings(dateStr, hour);
                return (
                  <div key={`${dateStr}-${hour}`}
                    className={`min-h-[40px] border-b border-r border-gray-50 p-1 transition-colors ${
                      slotBookings.length > 0 ? 'bg-brand-50' : 'hover:bg-gray-50'
                    }`}>
                    {slotBookings.map((b) => {
                      const asset = getAssetById(b.assetId);
                      return (
                        <div key={b.id} className="text-[10px] leading-tight bg-brand-100 text-brand-800
                                                     rounded px-1.5 py-0.5 mb-0.5 truncate font-medium">
                          {asset?.icon} {b.bookedBy}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </div>
    </>
  );
}

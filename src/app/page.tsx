'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ASSETS, TYPE_CONFIG, AssetType } from '@/lib/data';

const TYPES: (AssetType | 'all')[] = ['all', 'room', 'desk', 'equipment', 'vehicle', 'parking'];

export default function Home() {
  const [filter, setFilter] = useState<AssetType | 'all'>('all');
  const filtered = filter === 'all' ? ASSETS : ASSETS.filter((a) => a.type === filter);

  return (
    <>
      {/* Hero */}
      <section className="text-center py-20">
        <div className="inline-block mb-6 px-4 py-1.5 bg-brand-50 border border-brand-100 rounded-full">
          <span className="text-sm text-brand-700 font-medium">✨ No login required</span>
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.1]">
          Book{' '}
          <span className="bg-gradient-to-r from-brand-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            anything
          </span>
          <br />
          <span className="text-gray-400">in seconds</span>
        </h1>
        <p className="mt-6 text-lg text-gray-500 max-w-lg mx-auto leading-relaxed">
          Rooms, desks, projectors, vehicles, parking spots — one platform for every
          shared resource in your office.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="#assets" className="px-6 py-3 bg-brand-600 text-white font-semibold rounded-xl
                                        hover:bg-brand-500 transition-all shadow-lg shadow-brand-200">
            Browse Assets ↓
          </a>
          <a href="/calendar" className="px-6 py-3 bg-white border border-gray-200 font-semibold rounded-xl
                                          hover:border-brand-300 transition-all">
            View Calendar
          </a>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-20">
        <div className="text-center">
          <div className="text-3xl font-bold text-brand-600">15</div>
          <div className="text-sm text-gray-500">Assets</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600">5</div>
          <div className="text-sm text-gray-500">Categories</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-emerald-600">0</div>
          <div className="text-sm text-gray-500">Logins needed</div>
        </div>
      </div>

      {/* Feature pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {[
          { icon: '🏢', label: 'Meeting rooms' },
          { icon: '💺', label: 'Hot desks' },
          { icon: '📽️', label: 'Equipment' },
          { icon: '🚐', label: 'Vehicles' },
          { icon: '🅿️', label: 'Parking' },
          { icon: '📅', label: 'Calendar view' },
        ].map((f) => (
          <div key={f.label} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100
                                        rounded-full text-sm shadow-sm">
            <span>{f.icon}</span>
            <span className="text-gray-700 font-medium">{f.label}</span>
          </div>
        ))}
      </div>

      {/* Assets */}
      <section id="assets">
        <h2 className="text-3xl font-bold mb-2">All Assets</h2>
        <p className="text-gray-500 mb-6">Pick something to book.</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === t
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-brand-300'
              }`}
            >
              {t === 'all' ? 'All' : TYPE_CONFIG[t].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((asset) => {
            const tc = TYPE_CONFIG[asset.type];
            return (
              <Link href={`/book/${asset.id}`} key={asset.id}>
                <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm
                              hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer">
                  <div className="text-3xl mb-3">{asset.icon}</div>
                  <h3 className="font-bold text-lg group-hover:text-brand-600 transition-colors">{asset.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {asset.location}
                    {asset.capacity && ` · Capacity: ${asset.capacity}`}
                  </p>
                  <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${tc.bg} ${tc.color}`}>
                    {tc.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

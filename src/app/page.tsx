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
      <section className="text-center py-16">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
          Book{' '}
          <span className="bg-gradient-to-r from-brand-500 to-cyan-500 bg-clip-text text-transparent">
            anything
          </span>
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-md mx-auto">
          Rooms, desks, equipment, vehicles, parking — one platform, no login.
        </p>
      </section>

      {/* Filters */}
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

      {/* Asset grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((asset) => {
          const tc = TYPE_CONFIG[asset.type];
          return (
            <Link href={`/book/${asset.id}`} key={asset.id}>
              <div className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm
                            hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer">
                <div className="text-3xl mb-3">{asset.icon}</div>
                <h3 className="font-bold text-lg">{asset.name}</h3>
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
    </>
  );
}

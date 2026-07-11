'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ASSETS, AssetType, TYPE_CONFIG, todayISO } from '@/lib/data';
import { TypeFilter } from '@/components/TypeFilter';
import { AssetMark } from '@/components/AssetMark';
import { useBookings } from '@/hooks/useBookings';

export default function Home() {
  const [filter, setFilter] = useState<AssetType | 'all'>('all');
  const { bookings, ready } = useBookings();
  const today = todayISO();

  const filtered = filter === 'all' ? ASSETS : ASSETS.filter((a) => a.type === filter);

  const busyToday = useMemo(() => {
    const set = new Set<string>();
    bookings.forEach((b) => {
      if (b.date === today) set.add(b.assetId);
    });
    return set;
  }, [bookings, today]);

  return (
    <>
      <section className="relative -mx-6 mb-16 overflow-hidden px-6 pb-16 pt-8 sm:pt-14">
        <div
          className="pointer-events-none absolute inset-0 -z-10 animate-drift bg-[radial-gradient(ellipse_at_30%_20%,rgba(44,90,69,0.22),transparent_55%),radial-gradient(ellipse_at_85%_30%,rgba(196,132,45,0.16),transparent_45%)]"
          aria-hidden
        />
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-rise font-display text-5xl font-semibold tracking-tight text-ink-900 sm:text-7xl">
            boka<span className="text-pine-600">Nu</span>
          </p>
          <h1 className="animate-rise-delay mt-5 font-display text-2xl font-medium leading-snug text-ink-800 sm:text-3xl">
            Shared rooms, desks, and gear — booked in one breath.
          </h1>
          <p className="animate-rise-late mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-600">
            No login. Pick what you need, leave your name, and everyone can see it.
          </p>
          <div className="animate-rise-late mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#assets"
              className="rounded-xl bg-pine-800 px-6 py-3 text-sm font-semibold text-mist-50 shadow-soft transition hover:bg-pine-700"
            >
              Browse assets
            </a>
            <Link
              href="/calendar"
              className="rounded-xl bg-white/80 px-6 py-3 text-sm font-semibold text-ink-800 ring-1 ring-ink-100 transition hover:ring-pine-300"
            >
              Open calendar
            </Link>
          </div>
        </div>
      </section>

      <section id="assets">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-ink-900">What can you book?</h2>
            <p className="mt-1 text-ink-600">
              {ready
                ? `${busyToday.size} assets have bookings today — free ones are ready now.`
                : 'Loading availability…'}
            </p>
          </div>
          <TypeFilter value={filter} onChange={setFilter} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((asset, i) => {
            const tc = TYPE_CONFIG[asset.type];
            const isBusy = busyToday.has(asset.id);
            return (
              <Link
                href={`/book/${asset.id}`}
                key={asset.id}
                className="group block animate-rise rounded-2xl bg-white/80 p-5 shadow-soft ring-1 ring-ink-100/80 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:ring-pine-300"
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <AssetMark asset={asset} />
                  <span
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                      isBusy
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-pine-50 text-pine-700'
                    }`}
                  >
                    {isBusy ? 'Busy today' : 'Open today'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink-900 transition-colors group-hover:text-pine-700">
                  {asset.name}
                </h3>
                <p className="mt-1 text-sm text-ink-600">
                  {asset.location}
                  {asset.capacity ? ` · seats ${asset.capacity}` : ''}
                </p>
                <span
                  className={`mt-3 inline-block rounded-md px-2.5 py-1 text-xs font-semibold ${tc.bg} ${tc.color}`}
                >
                  {tc.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

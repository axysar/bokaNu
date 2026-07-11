'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ASSETS, AssetType, TYPE_CONFIG, todayISO } from '@/lib/data';
import { messaging } from '@/lib/brand';
import { TypeFilter } from '@/components/TypeFilter';
import { AssetMark } from '@/components/AssetMark';
import { Button } from '@/components/Button';
import { LoadingBlock } from '@/components/States';
import { useBookings } from '@/hooks/useBookings';

export default function HomeClient() {
  const search = useSearchParams();
  const slotDate = search.get('date');
  const slotTime = search.get('time');
  const [filter, setFilter] = useState<AssetType | 'all'>('all');
  const { bookings, ready } = useBookings();
  const today = todayISO();

  const filtered = filter === 'all' ? ASSETS : ASSETS.filter((a) => a.type === filter);

  const bookingsTodayByAsset = useMemo(() => {
    const map = new Map<string, number>();
    bookings.forEach((b) => {
      if (b.date === today) map.set(b.assetId, (map.get(b.assetId) || 0) + 1);
    });
    return map;
  }, [bookings, today]);

  const busyCount = bookingsTodayByAsset.size;
  const bookHref = (id: string) => {
    if (slotDate && slotTime) return `/book/${id}?date=${slotDate}&time=${slotTime}`;
    return `/book/${id}`;
  };

  return (
    <>
      {slotDate && slotTime ? (
        <div className="mb-6 rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] px-4 py-3 text-sm text-pine-800 ring-1 ring-pine-100">
          Booking for <strong>{slotDate}</strong> at <strong>{slotTime}</strong> — pick an asset below.
          <Link href="/" className="ml-2 font-medium underline-offset-4 hover:underline">
            Clear
          </Link>
        </div>
      ) : null}

      <section className="relative -mx-6 mb-12 overflow-hidden px-6 pb-12 pt-6 sm:pt-10">
        <div
          className="pointer-events-none absolute inset-0 -z-10 animate-drift bg-[radial-gradient(ellipse_at_30%_20%,rgba(44,90,69,0.22),transparent_55%),radial-gradient(ellipse_at_85%_30%,rgba(196,132,45,0.16),transparent_45%)]"
          aria-hidden
        />
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-rise font-display text-5xl font-semibold tracking-tight text-[var(--color-text)] sm:text-7xl">
            boka<span className="text-pine-600">Nu</span>
          </p>
          <h1 className="animate-rise-delay mt-5 font-display text-2xl font-medium leading-snug text-[var(--color-text)] sm:text-3xl">
            Book the room before the whiteboard does.
          </h1>
          <p className="animate-rise-late mx-auto mt-4 max-w-lg text-base leading-relaxed text-[var(--color-text-muted)]">
            {messaging.oneLiner.replace('bokaNu helps small offices ', '').replace(/^./, (c) => c.toUpperCase())}
          </p>
          <div className="animate-rise-late mt-8 flex flex-wrap justify-center gap-3">
            <a href="#assets">
              <Button>{messaging.ctaPrimary}</Button>
            </a>
            <Link href="/calendar">
              <Button variant="secondary">{messaging.ctaSecondary}</Button>
            </Link>
          </div>
          <p className="animate-rise-late mt-5 text-xs text-[var(--color-text-muted)]">
            No signup. Name only. Bookings sync on this server for everyone using it.
          </p>
        </div>
      </section>

      <section className="mb-14 grid gap-6 sm:grid-cols-3" aria-label="Why bokaNu">
        {messaging.valueProps.map((vp) => (
          <div
            key={vp.title}
            className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]"
          >
            <h2 className="font-display text-lg font-semibold text-[var(--color-text)]">{vp.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{vp.body}</p>
          </div>
        ))}
      </section>

      <section id="assets">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-[var(--color-text)]">Shared assets</h2>
            <p className="mt-1 text-[var(--color-text-muted)]">
              {ready
                ? busyCount === 0
                  ? 'Nothing booked today yet — pick any asset.'
                  : `${busyCount} asset${busyCount === 1 ? '' : 's'} have bookings today. Open ones still take new slots.`
                : 'Checking today’s board…'}
            </p>
          </div>
          <TypeFilter value={filter} onChange={setFilter} />
        </div>

        {!ready ? (
          <LoadingBlock label="Loading assets" />
        ) : filtered.length === 0 ? (
          <div
            className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] px-6 py-16 text-center shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]"
            role="status"
          >
            <p className="font-display text-2xl font-semibold text-[var(--color-text)]">Nothing in this filter</p>
            <p className="mx-auto mt-2 max-w-sm text-[var(--color-text-muted)]">
              Try another type, or show everything on the board.
            </p>
            <div className="mt-6">
              <Button onClick={() => setFilter('all')}>Show all assets</Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((asset, i) => {
              const tc = TYPE_CONFIG[asset.type];
              const count = bookingsTodayByAsset.get(asset.id) || 0;
              const hasBookings = count > 0;
              return (
                <Link
                  href={bookHref(asset.id)}
                  key={asset.id}
                  className="group block animate-rise rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)] transition duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-surface-solid)] hover:ring-pine-300"
                  style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <AssetMark asset={asset} />
                    <span
                      className={`rounded-[var(--radius-sm)] px-2 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                        hasBookings
                          ? 'bg-[var(--color-caution-soft)] text-[var(--color-caution)]'
                          : 'bg-[var(--color-primary-soft)] text-pine-700'
                      }`}
                    >
                      {hasBookings ? `${count} today` : 'Clear today'}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--color-text)] transition-colors group-hover:text-pine-700">
                    {asset.name}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {asset.location}
                    {asset.capacity ? ` · seats ${asset.capacity}` : ''}
                  </p>
                  <span
                    className={`mt-3 inline-block rounded-[var(--radius-sm)] px-2.5 py-1 text-xs font-semibold ${tc.bg} ${tc.color}`}
                  >
                    {tc.label}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-16 border-t border-[var(--color-border)] pt-10">
        <h2 className="font-display text-2xl font-semibold text-[var(--color-text)]">Honest answers</h2>
        <dl className="mt-6 space-y-5">
          {messaging.objections.map((o) => (
            <div key={o.q}>
              <dt className="font-semibold text-[var(--color-text)]">{o.q}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-text-muted)]">{o.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm text-[var(--color-text-muted)]">
          More on who this is for:{' '}
          <Link href="/why" className="font-medium text-pine-700 underline-offset-4 hover:underline">
            Why bokaNu
          </Link>
        </p>
      </section>
    </>
  );
}

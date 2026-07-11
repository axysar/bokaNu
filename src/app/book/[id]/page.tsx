'use client';

import { FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  findConflicts,
  formatDuration,
  formatFriendlyDate,
  getAssetById,
  todayISO,
  TYPE_CONFIG,
} from '@/lib/data';
import { AssetMark } from '@/components/AssetMark';
import { useBookings } from '@/hooks/useBookings';

export default function BookPage() {
  const params = useParams();
  const router = useRouter();
  const asset = getAssetById(params.id as string);
  const { bookings, ready, addBooking } = useBookings();
  const minDate = todayISO();

  const [name, setName] = useState('');
  const [date, setDate] = useState(minDate);
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState('60');
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState('');

  const conflicts = useMemo(() => {
    if (!asset) return [];
    return findConflicts(bookings, asset.id, date, time, Number(duration));
  }, [bookings, asset, date, time, duration]);

  const existingForDay = useMemo(() => {
    if (!asset) return [];
    return bookings
      .filter((b) => b.assetId === asset.id && b.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [bookings, asset, date]);

  if (!asset) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-2xl text-ink-600">That asset isn’t here.</p>
        <Link href="/" className="mt-4 inline-block text-pine-700 underline-offset-4 hover:underline">
          Back to assets
        </Link>
      </div>
    );
  }

  const tc = TYPE_CONFIG[asset.type];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Please leave a name so others know who booked it.');
      return;
    }
    if (date < minDate) {
      setError('Past dates can’t be booked — pick today or later.');
      return;
    }
    if (conflicts.length > 0) {
      setError('That slot overlaps an existing booking. Pick another time.');
      return;
    }
    addBooking({
      assetId: asset.id,
      bookedBy: name.trim(),
      date,
      startTime: time,
      duration: Number(duration),
      notes: notes.trim(),
    });
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="mx-auto mt-16 max-w-md animate-rise rounded-2xl bg-white/90 p-10 text-center shadow-soft ring-1 ring-ink-100">
        <p className="font-display text-3xl font-semibold text-pine-800">It’s yours.</p>
        <p className="mt-3 text-ink-600 leading-relaxed">
          <strong className="text-ink-900">{asset.name}</strong> is reserved for{' '}
          <strong className="text-ink-900">{name}</strong> on {formatFriendlyDate(date)} at {time} (
          {formatDuration(Number(duration))}).
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => router.push('/bookings')}
            className="rounded-xl bg-pine-800 px-5 py-2.5 text-sm font-semibold text-mist-50 hover:bg-pine-700"
          >
            See all bookings
          </button>
          <button
            type="button"
            onClick={() => router.push('/')}
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink-800 ring-1 ring-ink-100 hover:ring-pine-300"
          >
            Browse more
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_280px]">
      <div>
        <div className="mb-6 flex items-center gap-4">
          <AssetMark asset={asset} size="lg" />
          <div>
            <h1 className="font-display text-3xl font-semibold text-ink-900">{asset.name}</h1>
            <p className="mt-1 text-sm text-ink-600">
              {asset.location}
              {asset.capacity ? ` · seats ${asset.capacity}` : ''}
            </p>
            <span
              className={`mt-2 inline-block rounded-md px-2.5 py-0.5 text-xs font-semibold ${tc.bg} ${tc.color}`}
            >
              {tc.label}
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white/90 p-7 shadow-soft ring-1 ring-ink-100"
        >
          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-ink-700">Your name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="So colleagues know who’s using it"
              className="w-full rounded-xl border border-ink-100 bg-mist-50/50 px-4 py-2.5 text-sm transition focus:border-pine-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-200"
            />
          </div>

          <div className="mb-5 grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-700">Date</label>
              <input
                type="date"
                value={date}
                min={minDate}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full rounded-xl border border-ink-100 bg-mist-50/50 px-4 py-2.5 text-sm focus:border-pine-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-200"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-700">Start time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="w-full rounded-xl border border-ink-100 bg-mist-50/50 px-4 py-2.5 text-sm focus:border-pine-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-200"
              />
            </div>
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-ink-700">Duration</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-ink-100 bg-mist-50/50 px-4 py-2.5 text-sm focus:border-pine-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-200"
            >
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="120">2 hours</option>
              <option value="240">Half day</option>
              <option value="480">Full day</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="mb-1.5 block text-sm font-medium text-ink-700">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Whiteboard markers, key fob, etc."
              className="w-full resize-none rounded-xl border border-ink-100 bg-mist-50/50 px-4 py-2.5 text-sm focus:border-pine-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-200"
            />
          </div>

          {conflicts.length > 0 && (
            <div className="mb-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-amber-100">
              Overlaps with {conflicts.map((c) => `${c.bookedBy} at ${c.startTime}`).join(', ')}.
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!ready || conflicts.length > 0 || date < minDate}
            className="w-full rounded-xl bg-pine-800 py-3 text-sm font-semibold text-mist-50 shadow-soft transition hover:bg-pine-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Confirm booking
          </button>
        </form>
      </div>

      <aside className="rounded-2xl bg-pine-900 p-5 text-mist-50 shadow-soft lg:mt-16">
        <h2 className="font-display text-lg font-semibold">On this day</h2>
        <p className="mt-1 text-sm text-pine-200">{formatFriendlyDate(date)}</p>
        <ul className="mt-4 space-y-3">
          {!ready && <li className="text-sm text-pine-200">Loading…</li>}
          {ready && existingForDay.length === 0 && (
            <li className="text-sm text-pine-200">Nothing booked yet — the day is clear.</li>
          )}
          {existingForDay.map((b) => (
            <li key={b.id} className="rounded-lg bg-white/10 px-3 py-2 text-sm">
              <div className="font-medium">{b.startTime}</div>
              <div className="text-pine-100">
                {b.bookedBy} · {formatDuration(b.duration)}
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

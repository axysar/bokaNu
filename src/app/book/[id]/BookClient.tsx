'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  findConflicts,
  formatDuration,
  formatFriendlyDate,
  getAssetById,
  todayISO,
  TYPE_CONFIG,
} from '@/lib/data';
import { AssetMark } from '@/components/AssetMark';
import { Button } from '@/components/Button';
import { InlineAlert } from '@/components/States';
import { useBookings } from '@/hooks/useBookings';

const NAME_KEY = 'bokanu-display-name';

const fieldClass =
  'w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-accent)] px-4 py-2.5 text-sm transition focus:border-pine-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-200';

export default function BookClient() {
  const params = useParams();
  const search = useSearchParams();
  const router = useRouter();
  const asset = getAssetById(params.id as string);
  const { bookings, ready, addBooking } = useBookings();
  const minDate = todayISO();

  const presetDate = search.get('date');
  const presetTime = search.get('time');

  const [name, setName] = useState('');
  const [date, setDate] = useState(
    presetDate && presetDate >= minDate ? presetDate : minDate
  );
  const [time, setTime] = useState(presetTime || '09:00');
  const [duration, setDuration] = useState('60');
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(NAME_KEY);
    if (saved) setName(saved);
  }, []);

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
        <p className="font-display text-2xl text-[var(--color-text-muted)]">That asset isn’t on this board.</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">It may have been removed, or the link is wrong.</p>
        <div className="mt-6">
          <Link href="/">
            <Button>Back to assets</Button>
          </Link>
        </div>
      </div>
    );
  }

  const tc = TYPE_CONFIG[asset.type];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Add your name so colleagues know who booked it.');
      return;
    }
    if (date < minDate) {
      setError('Past dates can’t be booked. Pick today or a later day.');
      return;
    }
    if (conflicts.length > 0) {
      setError('That slot overlaps an existing booking. Choose another time.');
      return;
    }
    const trimmed = name.trim();
    localStorage.setItem(NAME_KEY, trimmed);
    setSaving(true);
    try {
      await addBooking({
        assetId: asset.id,
        bookedBy: trimmed,
        date,
        startTime: time,
        duration: Number(duration),
        notes: notes.trim(),
      });
      setBooked(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save booking.');
    } finally {
      setSaving(false);
    }
  };

  if (booked) {
    return (
      <div className="mx-auto mt-16 max-w-md animate-rise rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-10 text-center shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]">
        <p className="font-display text-3xl font-semibold text-pine-800">It’s on the board.</p>
        <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">
          <strong className="text-[var(--color-text)]">{asset.name}</strong> is reserved for{' '}
          <strong className="text-[var(--color-text)]">{name}</strong> on {formatFriendlyDate(date)} at {time} (
          {formatDuration(Number(duration))}).
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button onClick={() => router.push('/bookings')}>See all bookings</Button>
          <Button variant="secondary" onClick={() => router.push('/')}>
            Book another
          </Button>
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
            <h1 className="font-display text-3xl font-semibold text-[var(--color-text)]">{asset.name}</h1>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {asset.location}
              {asset.capacity ? ` · seats ${asset.capacity}` : ''}
            </p>
            <span
              className={`mt-2 inline-block rounded-[var(--radius-sm)] px-2.5 py-0.5 text-xs font-semibold ${tc.bg} ${tc.color}`}
            >
              {tc.label}
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]"
          noValidate
        >
          <div className="mb-5">
            <label htmlFor="book-name" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
              Your name
            </label>
            <input
              id="book-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              placeholder="So colleagues know who’s using it"
              className={fieldClass}
            />
          </div>

          <div className="mb-5 grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="book-date" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
                Date
              </label>
              <input
                id="book-date"
                type="date"
                value={date}
                min={minDate}
                onChange={(e) => setDate(e.target.value)}
                required
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="book-time" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
                Start time
              </label>
              <input
                id="book-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className={fieldClass}
              />
            </div>
          </div>

          <div className="mb-5">
            <label htmlFor="book-duration" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
              Duration
            </label>
            <select
              id="book-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className={fieldClass}
            >
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="120">2 hours</option>
              <option value="240">Half day</option>
              <option value="480">Full day</option>
            </select>
          </div>

          <div className="mb-6">
            <label htmlFor="book-notes" className="mb-1.5 block text-sm font-medium text-[var(--color-text)]">
              Notes <span className="font-normal text-[var(--color-text-muted)]">(optional)</span>
            </label>
            <textarea
              id="book-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="Whiteboard markers, key fob, etc."
              className={`${fieldClass} resize-none`}
            />
          </div>

          {conflicts.length > 0 && (
            <div className="mb-4">
              <InlineAlert tone="caution">
                Overlaps with {conflicts.map((c) => `${c.bookedBy} at ${c.startTime}`).join(', ')}. Pick a free
                slot from the day list.
              </InlineAlert>
            </div>
          )}
          {error && (
            <div className="mb-4">
              <InlineAlert tone="danger">{error}</InlineAlert>
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={!ready || saving || conflicts.length > 0 || date < minDate}
          >
            {saving ? 'Saving…' : 'Confirm booking'}
          </Button>
        </form>
      </div>

      <aside className="rounded-[var(--radius-lg)] bg-[var(--color-primary)] p-5 text-[var(--color-on-primary)] shadow-[var(--shadow-soft)] lg:mt-16">
        <h2 className="font-display text-lg font-semibold">On this day</h2>
        <p className="mt-1 text-sm text-pine-200">{formatFriendlyDate(date)}</p>
        <ul className="mt-4 space-y-3">
          {!ready && <li className="text-sm text-pine-200">Loading the day…</li>}
          {ready && existingForDay.length === 0 && (
            <li className="text-sm text-pine-200">Clear day — nothing booked yet.</li>
          )}
          {existingForDay.map((b) => (
            <li key={b.id} className="rounded-[var(--radius-sm)] bg-white/10 px-3 py-2 text-sm">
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

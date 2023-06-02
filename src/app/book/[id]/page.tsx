'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getAssetById, TYPE_CONFIG } from '@/lib/data';

export default function BookPage() {
  const params = useParams();
  const router = useRouter();
  const asset = getAssetById(params.id as string);

  const [name, setName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState('60');
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);

  if (!asset) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg">Asset not found.</p>
      </div>
    );
  }

  const tc = TYPE_CONFIG[asset.type];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app this would POST to an API
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="max-w-md mx-auto mt-20 bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="text-2xl font-bold">Booked!</h2>
        <p className="mt-3 text-gray-500">
          <strong>{asset.name}</strong> reserved for <strong>{name}</strong> on{' '}
          <strong>{date}</strong> at <strong>{time}</strong>.
        </p>
        <button
          onClick={() => router.push('/')}
          className="mt-6 px-6 py-2.5 bg-brand-600 text-white font-semibold rounded-xl
                     hover:bg-brand-500 transition-all"
        >
          Back to Assets
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <div className="text-4xl">{asset.icon}</div>
        <div>
          <h1 className="text-2xl font-bold">{asset.name}</h1>
          <span className={`inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold ${tc.bg} ${tc.color}`}>
            {tc.label}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
          <input
            value={name} onChange={(e) => setName(e.target.value)} required
            placeholder="e.g. Johan"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm
                       focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm
                         focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Time</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm
                         focus:ring-2 focus:ring-brand-500 focus:border-transparent" />
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration</label>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm
                       focus:ring-2 focus:ring-brand-500 focus:border-transparent">
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
            <option value="120">2 hours</option>
            <option value="240">Half day</option>
            <option value="480">Full day</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes (optional)</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2}
            placeholder="e.g. need whiteboard markers"
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm
                       focus:ring-2 focus:ring-brand-500 focus:border-transparent resize-none" />
        </div>

        <button type="submit"
          className="w-full py-3 bg-brand-600 text-white font-semibold rounded-xl
                     hover:bg-brand-500 transition-all shadow-md shadow-brand-200">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

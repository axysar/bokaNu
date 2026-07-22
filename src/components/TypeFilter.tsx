'use client';

import { AssetType, TYPE_CONFIG } from '@/lib/data';

const TYPES: (AssetType | 'all')[] = ['all', 'room', 'desk', 'equipment', 'vehicle', 'parking'];

export function TypeFilter({
  value,
  onChange,
  size = 'md',
}: {
  value: AssetType | 'all';
  onChange: (v: AssetType | 'all') => void;
  size?: 'sm' | 'md';
}) {
  const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm';
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by type">
      {TYPES.map((t) => {
        const active = value === t;
        return (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t)}
            className={`${pad} rounded-lg font-medium transition-colors duration-200 ${
              active
                ? 'bg-pine-800 text-mist-50'
                : 'bg-white/70 text-ink-600 ring-1 ring-ink-100 hover:ring-pine-300 hover:text-pine-800'
            }`}
          >
            {t === 'all' ? 'All' : TYPE_CONFIG[t].label}
          </button>
        );
      })}
    </div>
  );
}

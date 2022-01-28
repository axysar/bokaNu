import React from 'react';

const TYPE_CONFIGS = {
  room: { emoji: '🏢', color: '#1565c0', bg: '#e3f2fd', label: 'Room' },
  desk: { emoji: '💺', color: '#4527a0', bg: '#ede7f6', label: 'Desk' },
  equipment: { emoji: '📽️', color: '#e65100', bg: '#fff3e0', label: 'Equipment' },
  vehicle: { emoji: '🚐', color: '#2e7d32', bg: '#e8f5e9', label: 'Vehicle' },
  parking: { emoji: '🅿️', color: '#546e7a', bg: '#eceff1', label: 'Parking' },
  other: { emoji: '📦', color: '#757575', bg: '#f5f5f5', label: 'Other' },
};

export function getTypeConfig(type) {
  return TYPE_CONFIGS[type] || TYPE_CONFIGS.other;
}

export default function AssetIcon({ type, size = 40 }) {
  const config = getTypeConfig(type);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: config.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        flexShrink: 0,
      }}
    >
      {config.emoji}
    </div>
  );
}

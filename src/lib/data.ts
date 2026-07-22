export type AssetType = 'room' | 'desk' | 'equipment' | 'vehicle' | 'parking';

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  icon: string;
  capacity: number | null;
  location: string;
}

export interface Booking {
  id: string;
  assetId: string;
  bookedBy: string;
  date: string;
  startTime: string;
  duration: number;
  notes: string;
}

export const ASSETS: Asset[] = [
  { id: '1', name: 'Meeting Room A', type: 'room', icon: 'R', capacity: 8, location: 'Floor 1' },
  { id: '2', name: 'Meeting Room B', type: 'room', icon: 'R', capacity: 4, location: 'Floor 1' },
  { id: '3', name: 'Board Room', type: 'room', icon: 'B', capacity: 16, location: 'Floor 2' },
  { id: '4', name: 'Phone Booth 1', type: 'room', icon: 'P', capacity: 1, location: 'Floor 1' },
  { id: '5', name: 'Phone Booth 2', type: 'room', icon: 'P', capacity: 1, location: 'Floor 2' },
  { id: '6', name: 'Hot Desk 1', type: 'desk', icon: 'D', capacity: 1, location: 'Open Area' },
  { id: '7', name: 'Hot Desk 2', type: 'desk', icon: 'D', capacity: 1, location: 'Open Area' },
  { id: '8', name: 'Hot Desk 3', type: 'desk', icon: 'D', capacity: 1, location: 'Open Area' },
  { id: '9', name: 'Projector', type: 'equipment', icon: 'E', capacity: null, location: 'Storage' },
  { id: '10', name: 'Webcam Kit', type: 'equipment', icon: 'E', capacity: null, location: 'IT Room' },
  { id: '11', name: 'Company Van', type: 'vehicle', icon: 'V', capacity: 5, location: 'Garage' },
  { id: '12', name: 'E-Bike', type: 'vehicle', icon: 'V', capacity: 1, location: 'Bike Room' },
  { id: '13', name: 'Parking A1', type: 'parking', icon: 'A', capacity: 1, location: 'Basement' },
  { id: '14', name: 'Parking A2', type: 'parking', icon: 'A', capacity: 1, location: 'Basement' },
  { id: '15', name: 'Parking B1', type: 'parking', icon: 'A', capacity: 1, location: 'Ground' },
];

export const TYPE_CONFIG: Record<
  AssetType,
  { color: string; bg: string; label: string; accent: string }
> = {
  room: { color: 'text-pine-800', bg: 'bg-pine-50', label: 'Room', accent: 'bg-pine-600' },
  desk: { color: 'text-ink-700', bg: 'bg-mist-100', label: 'Desk', accent: 'bg-ink-600' },
  equipment: { color: 'text-amber-800', bg: 'bg-amber-50', label: 'Equipment', accent: 'bg-amber-600' },
  vehicle: { color: 'text-teal-800', bg: 'bg-teal-50', label: 'Vehicle', accent: 'bg-teal-600' },
  parking: { color: 'text-slate-700', bg: 'bg-slate-100', label: 'Parking', accent: 'bg-slate-600' },
};

export function getAssetById(id: string): Asset | undefined {
  return ASSETS.find((a) => a.id === id);
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDaysISO(baseISO: string, days: number): string {
  const d = new Date(baseISO + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

/** Minutes from midnight for "HH:MM". */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + (m || 0);
}

export function rangesOverlap(
  aStart: number,
  aDuration: number,
  bStart: number,
  bDuration: number
): boolean {
  const aEnd = aStart + aDuration;
  const bEnd = bStart + bDuration;
  return aStart < bEnd && bStart < aEnd;
}

export function findConflicts(
  bookings: Booking[],
  assetId: string,
  date: string,
  startTime: string,
  duration: number,
  excludeId?: string
): Booking[] {
  const start = timeToMinutes(startTime);
  return bookings.filter((b) => {
    if (b.assetId !== assetId || b.date !== date) return false;
    if (excludeId && b.id === excludeId) return false;
    return rangesOverlap(start, duration, timeToMinutes(b.startTime), b.duration);
  });
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  if (minutes === 60) return '1 hour';
  if (minutes % 60 === 0) return `${minutes / 60} hours`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

export function formatFriendlyDate(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

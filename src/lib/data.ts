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
  { id: '1', name: 'Meeting Room A', type: 'room', icon: '🏢', capacity: 8, location: 'Floor 1' },
  { id: '2', name: 'Meeting Room B', type: 'room', icon: '🏢', capacity: 4, location: 'Floor 1' },
  { id: '3', name: 'Board Room', type: 'room', icon: '🏛️', capacity: 16, location: 'Floor 2' },
  { id: '4', name: 'Phone Booth 1', type: 'room', icon: '📞', capacity: 1, location: 'Floor 1' },
  { id: '5', name: 'Phone Booth 2', type: 'room', icon: '📞', capacity: 1, location: 'Floor 2' },
  { id: '6', name: 'Hot Desk 1', type: 'desk', icon: '💺', capacity: 1, location: 'Open Area' },
  { id: '7', name: 'Hot Desk 2', type: 'desk', icon: '💺', capacity: 1, location: 'Open Area' },
  { id: '8', name: 'Hot Desk 3', type: 'desk', icon: '💺', capacity: 1, location: 'Open Area' },
  { id: '9', name: 'Projector', type: 'equipment', icon: '📽️', capacity: null, location: 'Storage' },
  { id: '10', name: 'Webcam Kit', type: 'equipment', icon: '📹', capacity: null, location: 'IT Room' },
  { id: '11', name: 'Company Van', type: 'vehicle', icon: '🚐', capacity: 5, location: 'Garage' },
  { id: '12', name: 'E-Bike', type: 'vehicle', icon: '🚲', capacity: 1, location: 'Bike Room' },
  { id: '13', name: 'Parking A1', type: 'parking', icon: '��️', capacity: 1, location: 'Basement' },
  { id: '14', name: 'Parking A2', type: 'parking', icon: '🅿️', capacity: 1, location: 'Basement' },
  { id: '15', name: 'Parking B1', type: 'parking', icon: '🅿️', capacity: 1, location: 'Ground' },
];

export const TYPE_CONFIG: Record<AssetType, { color: string; bg: string; label: string }> = {
  room: { color: 'text-blue-700', bg: 'bg-blue-50', label: 'Room' },
  desk: { color: 'text-violet-700', bg: 'bg-violet-50', label: 'Desk' },
  equipment: { color: 'text-orange-700', bg: 'bg-orange-50', label: 'Equipment' },
  vehicle: { color: 'text-emerald-700', bg: 'bg-emerald-50', label: 'Vehicle' },
  parking: { color: 'text-slate-600', bg: 'bg-slate-100', label: 'Parking' },
};

export function getAssetById(id: string): Asset | undefined {
  return ASSETS.find((a) => a.id === id);
}

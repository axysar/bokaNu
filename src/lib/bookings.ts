import { Booking } from './data';

// In-memory bookings store (mock — would be DB in production)
export const MOCK_BOOKINGS: Booking[] = [
  { id: 'b1', assetId: '1', bookedBy: 'Alice Chen', date: '2025-02-17', startTime: '09:00', duration: 60, notes: '' },
  { id: 'b2', assetId: '3', bookedBy: 'Bob Smith', date: '2025-02-17', startTime: '14:00', duration: 120, notes: 'Board presentation' },
  { id: 'b3', assetId: '9', bookedBy: 'Carol Davis', date: '2025-02-17', startTime: '10:00', duration: 240, notes: 'Client demo' },
  { id: 'b4', assetId: '11', bookedBy: 'David Kim', date: '2025-02-18', startTime: '08:00', duration: 480, notes: 'Delivery run' },
  { id: 'b5', assetId: '6', bookedBy: 'Eva Johansson', date: '2025-02-17', startTime: '09:00', duration: 480, notes: '' },
  { id: 'b6', assetId: '13', bookedBy: 'Farid Hassan', date: '2025-02-17', startTime: '07:00', duration: 480, notes: '' },
  { id: 'b7', assetId: '2', bookedBy: 'Grace Lee', date: '2025-02-18', startTime: '11:00', duration: 60, notes: 'Standup' },
  { id: 'b8', assetId: '4', bookedBy: 'Hans Müller', date: '2025-02-18', startTime: '15:00', duration: 30, notes: 'Quick call' },
  { id: 'b9', assetId: '12', bookedBy: 'Ingrid Olsen', date: '2025-02-19', startTime: '12:00', duration: 120, notes: 'Lunch errand' },
  { id: 'b10', assetId: '1', bookedBy: 'Johan Berg', date: '2025-02-19', startTime: '09:00', duration: 60, notes: '' },
];

export function getBookingsForAsset(assetId: string): Booking[] {
  return MOCK_BOOKINGS.filter((b) => b.assetId === assetId);
}

export function getBookingsForDate(date: string): Booking[] {
  return MOCK_BOOKINGS.filter((b) => b.date === date);
}

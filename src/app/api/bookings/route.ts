import { NextResponse } from 'next/server';
import { listBookings, createBooking } from '@/lib/booking-store.server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const bookings = await listBookings();
  return NextResponse.json({ bookings, source: 'shared' });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const input = body as {
    assetId?: string;
    bookedBy?: string;
    date?: string;
    startTime?: string;
    duration?: number;
    notes?: string;
  };

  const result = await createBooking({
    assetId: String(input.assetId || ''),
    bookedBy: String(input.bookedBy || ''),
    date: String(input.date || ''),
    startTime: String(input.startTime || ''),
    duration: Number(input.duration || 0),
    notes: String(input.notes || ''),
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, conflicts: result.conflicts || [] },
      { status: 409 }
    );
  }

  return NextResponse.json({ booking: result.booking }, { status: 201 });
}

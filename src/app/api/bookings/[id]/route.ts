import { NextResponse } from 'next/server';
import { deleteBooking } from '@/lib/booking-store.server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  const result = await deleteBooking(context.params.id);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

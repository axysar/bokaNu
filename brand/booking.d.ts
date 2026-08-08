/**
 * Core object: Booking
 *
 * Derived from src/lib/data.ts and enforced by
 * src/lib/booking-store.server.ts + BookClient.
 *
 * A Booking is the single thing the product returns to the office:
 * a named reservation of one shared asset for a time range on a date.
 */

/** ISO calendar date, local office day — format YYYY-MM-DD. */
export type ISODate = string;

/** Wall-clock start — format HH:MM (24h). */
export type ClockTime = string;

/**
 * Reservation on the shared board.
 *
 * Field names are exactly as in product code / API / CSV export.
 */
export interface Booking {
  /** Stable id. Created as `b-${Date.now()}-${random}` or seed ids like `b1`. Always present after write. */
  id: string;

  /** References Asset.id from the hardcoded catalog. Always required. */
  assetId: string;

  /** Display name of the person who booked. Trimmed. Never empty on a valid write. */
  bookedBy: string;

  /** Booking day (ISODate). Must be >= today on create. Past dates are refused. */
  date: ISODate;

  /** Start time on `date` (ClockTime). Always required. */
  startTime: ClockTime;

  /**
   * Length in minutes. Always required and > 0 on create.
   * UI offers 30 | 60 | 120 | 240 | 480; API accepts Number(duration).
   */
  duration: number;

  /**
   * Free-text note. Always present as a string; may be empty `""`.
   * Trimmed on write. Legally allowed to be absent of meaning (empty).
   */
  notes: string;
}

/**
 * Invariants (must all hold for a stored booking)
 *
 * 1. Exactly one Booking per `id`.
 * 2. `bookedBy.trim()` length > 0.
 * 3. `assetId`, `date`, `startTime` present; `duration` is a finite number > 0.
 * 4. On create: `date >= today` (server local todayISO).
 * 5. No two bookings on the same `assetId` + `date` may have overlapping
 *    minute ranges [start, start+duration). Adjacent ranges are allowed.
 * 6. `notes` is always a string (never null/undefined in stored JSON).
 *
 * Valid empty result: `Booking[]` with length 0 — the quiet board.
 * That is not an error; surfaces say so in words ("Quiet board", "Clear today").
 *
 * Lifecycle (see brand/lifecycle.md):
 * form draft → validating → saving → on_board → cancel_confirm → deleted.
 * There is no approval / pending queue. Cancel removes the row (hard delete).
 */

/** Payload accepted by POST /api/bookings (id assigned server-side). */
export type BookingCreateInput = Omit<Booking, 'id'>;

/** Successful create response shape (derived from API route). */
export interface BookingCreateSuccess {
  booking: Booking;
}

/** Conflict / validation failure (HTTP 409 from API when overlap or rule fails). */
export interface BookingCreateFailure {
  error: string;
  conflicts?: Booking[];
}

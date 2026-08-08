/**
 * Supporting catalog object: Asset
 *
 * Derived from src/lib/data.ts. The catalog is currently a hardcoded
 * `ASSETS` array (15 items) — not user-editable at runtime.
 */

/** Exactly these five values exist in product code today. */
export type AssetType = 'room' | 'desk' | 'equipment' | 'vehicle' | 'parking';

/**
 * A bookable shared resource on the board.
 * Bookings point here via Booking.assetId === Asset.id.
 */
export interface Asset {
  /** String id used by bookings (e.g. "1" … "15" in seed catalog). */
  id: string;

  /** Human label shown on cards and calendar chips. */
  name: string;

  /** Drives filter chips, colour accents, and stats grouping. */
  type: AssetType;

  /**
   * Single-letter mark drawn in AssetMark (not an image icon set).
   * Examples in catalog: R, B, P, D, E, V, A.
   */
  icon: string;

  /**
   * Seat/person capacity when meaningful; `null` for gear without seats
   * (e.g. Projector, Webcam Kit).
   */
  capacity: number | null;

  /** Short location string (Floor, Garage, etc.). Always present in catalog. */
  location: string;
}

/** UI chrome for each AssetType — from TYPE_CONFIG in src/lib/data.ts. */
export interface AssetTypeConfig {
  /** Tailwind text colour class */
  color: string;
  /** Tailwind background class */
  bg: string;
  /** Title-case label for chips */
  label: string;
  /** Tailwind accent bar class */
  accent: string;
}

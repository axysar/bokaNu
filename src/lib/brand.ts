/**
 * bokaNu design system — declared values (Part III).
 *
 * Why this system: Scandinavian office calm — dense enough for daily booking,
 * airy enough for first-timers. Pine owns identity; amber owns caution; neutrals do the work.
 */

export const tokens = {
  /** Type scale — major third-ish for display, tight body for scanning lists */
  type: {
    display: '3.5rem', // hero brand
    h1: '1.875rem',
    h2: '1.5rem',
    h3: '1.25rem',
    body: '1rem',
    small: '0.875rem',
    micro: '0.75rem',
  },
  /** Spacing — 4px base; compose only from this ladder */
  space: {
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
  },
  /** Motion — explain change; honor reduced-motion elsewhere */
  motion: {
    instant: '120ms',
    fast: '200ms',
    calm: '350ms',
    drift: '18s',
  },
  radius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
  },
} as const;

/** Messaging hierarchy — Strategy craft (April Dunford protocol). */
export const messaging = {
  oneLiner:
    'bokaNu helps small offices book shared rooms, desks, and gear without the whiteboard that gets erased.',
  category: 'Shared-resource booking board (not a full workplace suite)',
  alternatives: ['Whiteboard / sticky notes', 'Slack thread', 'Outlook/Google room finder (rooms only)', 'Nothing — verbal claim'],
  valueProps: [
    {
      title: 'One board for everything shared',
      body: 'Rooms, desks, projectors, vans, parking — same flow, same calendar.',
      proof: 'Product ships five asset types in one list today.',
    },
    {
      title: 'Book in one breath — no login',
      body: 'Leave your name, pick a time, done. Colleagues see it immediately on this board.',
      proof: 'Confirm booking persists and appears on Bookings + Calendar in this browser.',
    },
    {
      title: 'Conflicts blocked before they happen',
      body: 'Overlapping slots on the same asset are refused — not discovered in the hallway.',
      proof: 'Conflict check runs before write; overlapping submit stays disabled.',
    },
  ],
  objections: [
    {
      q: 'Will the whole office see the same bookings?',
      a: 'Not yet across devices — this board lives in the browser until shared storage ships. Use one shared machine/kiosk, or treat it as a pilot board.',
    },
    {
      q: 'Can anyone cancel my booking?',
      a: 'Yes. No login means the board is social, not locked. Leave a clear name; cancel asks for confirmation.',
    },
    {
      q: 'Why not just use Google Calendar?',
      a: 'Calendar apps are great for meetings. They’re weak for desks, bikes, parking, and projectors in one glanceable board.',
    },
  ],
  icp: {
    name: 'Ops-minded teammate in a 10–80 person office',
    trigger: 'A meeting room double-booked, a projector “gone,” or parking claimed by whoever shouted first.',
    pains: ['Whiteboard erased overnight', 'Slack scroll to find who has the van', 'Room tools that ignore desks and gear'],
    gathers: ['Office Slack', 'Notion/wiki', 'Founder Twitter/LinkedIn in indie-hacker circles'],
  },
  ctaPrimary: 'Book something',
  ctaSecondary: 'See the week',
} as const;

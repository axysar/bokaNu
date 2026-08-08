# Content rules

Derived from shipped formatters and UI strings.

## Product naming

- Product: **bokaNu** (camel N). Wordmark: `boka` in ink + `Nu` in pine.  
- Do not write “BokaNu”, “Boka NU”, or “boka nu” in UI chrome.  
- Category phrase: “Shared-resource booking board (not a full workplace suite)”.

## Dates

- Storage / API: `YYYY-MM-DD` (`ISODate`).  
- Friendly UI: `formatFriendlyDate` → locale `weekday short`, `month short`, `day numeric` (e.g. “Mon, Aug 8”).  
- Calendar headers: `weekday short` + `day numeric`.

## Times

- Storage: `HH:MM` 24h.  
- Display: same string as stored for start times in lists; calendar uses hour labels `07:00`…`19:00`.

## Durations

- Storage: integer **minutes**.  
- Display via `formatDuration`:  
  - `&lt; 60` → `N min`  
  - `60` → `1 hour`  
  - multiples of 60 → `N hours`  
  - else → `Nh Mm`  
- Form labels: “30 minutes”, “1 hour”, “2 hours”, “Half day”, “Full day”.

## Numbers & stats

- Counts are integers of stored rows / assets.  
- Percentages on stats: `round((typeBookings / total) * 100)` — of bookings, not revenue.  
- Never invent benchmarks (“industry average”).

## Capitalisation

- Sentence case for body and most buttons (“Book something”, “Confirm booking”).  
- Type chips: Title case labels from `TYPE_CONFIG` (Room, Desk, …).  
- Status chips: “Clear today”, “N today” (not SCREAMING).

## Truncation

- Calendar chips: asset name first two words + first name of `bookedBy`.  
- Full detail always available on Bookings list.

## Pluralisation

- Prefer explicit UI strings already shipped (“1 asset” / “N assets”, “Nothing” empties).  
- Avoid clever i18n until localisation is in scope (see `later.md`).

## Empty-state phrasing (canonical)

| Context | Title | Body cue |
|---|---|---|
| Bookings all | Quiet board | Reserve a room, desk, or piece of gear… |
| Bookings filter | Nothing in this filter | Try another type… |
| Home filter | Nothing in this filter | Try another type, or show everything… |
| Home ready, zero busy | — | Nothing booked today yet — pick any asset. |

## Error phrasing (canonical — do not paraphrase into blame)

- “Add your name so colleagues know who booked it.”  
- “Name is required so colleagues know who booked it.”  
- “Date, time, and duration are required.”  
- “Past dates can’t be booked. Pick today or later.”  
- “That slot overlaps an existing booking.”  
- “That slot overlaps an existing booking. Choose another time.”  
- “Could not save booking.” / server messages as returned  
- “Booking not found.”  
- “Shared board unreachable — using this browser only.”

## Success phrasing

- Ceremony headline: **“It’s on the board.”**  
- Body names `asset.name`, person, friendly date, time, duration.

## CTAs (from messaging)

- Primary: “Book something”  
- Secondary: “See the week”  
- Book submit: “Confirm booking”

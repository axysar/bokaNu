# Trust rules

bokaNu asserts **board state** others rely on (who has what, when). Uncertainty handling *is* the brand. See also Canon §7.

## When values are shown plainly

| Assertion | Shown when |
|---|---|
| Booking row (`bookedBy`, `date`, `startTime`, `duration`, `notes`) | Row exists in store |
| Asset “Clear today” | No bookings for that asset on today |
| Asset “N today” | N ≥ 1 bookings for that asset today |
| Source “shared server store” | API boot + poll succeeded |
| Conflict names | Overlap detected before/at write |

## When values get a qualifier

| Assertion | Qualifier |
|---|---|
| Board is shared | Banner: “Shared board — everyone on this server sees the same bookings.” |
| Board is local | Amber banner: sync error or “Local-only mode — start the app server…” |
| Stats “Bookings stored” | Subline names source (shared vs this browser) |
| Capacity | Shown as “seats N” only when `capacity` is non-null |

## When values are withheld

- Past dates cannot be selected for new bookings (withheld by validation, not hidden failure).  
- No confidence scores, match percentages, or AI recommendations — product does not assert those.  
- No “you’re safe from cancel” — ownership is not asserted.

## How absence is expressed

| Missing thing | Copy / treatment |
|---|---|
| No bookings at all | “Quiet board” + invite to book |
| Filter empty | “Nothing in this filter” |
| Asset clear | “Clear today” (not a grey dash) |
| Day empty on book aside | “Clear day — nothing booked yet.” |
| Week empty | “No bookings this week yet…” |
| Unknown asset | “That asset isn’t on this board.” + reason |
| Notes empty | Omit quotation line (do not show empty quotes) |
| Capacity null | Omit “seats” clause |

## Provenance with assertions

| Field | Provenance |
|---|---|
| Booking | `id`, store file or localStorage, visible `bookedBy` |
| Source mode | `source: 'shared' \| 'local'` from client context |
| Conflicts | Existing `Booking` rows returned/compared |

## Refusal path

When the product has nothing worth writing:

- Overlap → refuse + name conflicts.  
- Invalid input → refuse + specific error string.  
- Do not invent a booking to “keep the board interesting.” Seed data exists for empty calendars in fresh installs — marketing must not present seed names as customer proof.

## Model-generated content

**Not applicable.** No LLM produces facts or language in the product today. If one is added later: fact layer = store; language layer must not invent `bookedBy`, times, or counts.

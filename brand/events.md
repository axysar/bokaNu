# Events & analytics taxonomy

**Status: draft / proposed.**  
No analytics call sites exist in the product today (`SOURCE.md`). Do not claim instrumentation is live.

## North-star (from `docs/STUDIO.md`)

- **North-star metric:** weekly bookings that are not seed data.  
- **Inputs:** time-to-first-booking, conflict blocks / week, cancel confirmations used.

## Proposed events

| Event name | When | Properties |
|---|---|---|
| `board_viewed` | Home / board ready | `source`: `shared` \| `local` |
| `booking_create_started` | Book form opened | `assetId`, `assetType` |
| `booking_created` | Successful write | `bookingId`, `assetId`, `assetType`, `duration`, `source`, `fromCalendarSlot`: boolean |
| `booking_rejected` | Validation or 409 | `reason`: `overlap` \| `past_date` \| `missing_name` \| `missing_fields` \| `api_error`, `assetId` |
| `booking_conflict_blocked` | Overlap detected | `assetId`, `conflictCount` |
| `booking_cancel_prompted` | Cancel clicked | `bookingId` |
| `booking_cancelled` | Confirmed cancel | `bookingId`, `source` |
| `booking_cancel_aborted` | Keep clicked | `bookingId` |
| `csv_exported` | Export CSV | `rowCount`, `filter` |
| `filter_changed` | Type filter | `surface`: `home` \| `bookings` \| `calendar`, `filter` |
| `calendar_slot_selected` | Empty hour clicked | `date`, `time` |
| `board_source_changed` | Shared↔local transition | `source` |

## Property conventions

- Use core-object field names (`assetId`, `duration`, …) — never aliases.  
- Never send free-text `notes` or raw PII beyond what is already on the shared board; if names are needed for product analytics, document retention separately (**todo**).  
- Timestamps: ISO UTC on the collector side.

## Release gate (when implemented)

- Event names match this table.  
- Conflict and local-source events are required — they protect honest marketing.

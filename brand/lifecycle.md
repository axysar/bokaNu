# Lifecycle — Booking states

There is **no human approval queue**. A valid booking becomes board truth on successful write.

## State machine

```
form_draft → validating → saving → on_board → cancel_confirm → deleted
                 │            │
                 └─► rejected (stays on form with error)
                              │
                              └─► (API down) may save via local path → on_board_local
```

| State | What happens | User sees | Duration (honest) | Retry |
|---|---|---|---|---|
| `form_draft` | User edits name/date/time/duration/notes | Book form + “On this day” aside | Until submit | n/a |
| `validating` | Client checks name, past date, conflicts | Inline caution if overlap | Instant | Change slot |
| `saving` | POST `/api/bookings` or local append | Button “Saving…” disabled | Typically &lt;1s on Node | Resubmit if error |
| `rejected` | 409 / validation error | `InlineAlert` + error string; conflicts named | Instant | Pick free slot |
| `on_board` | Row in shared store; poll may refresh others | Ceremony: “It’s on the board.” | Persists until cancel | n/a |
| `on_board_local` | Row in `localStorage` only | Same ceremony + caution banner on shell | Until clear / API returns | Switch to shared when API up (manual revisit) |
| `cancel_confirm` | User clicked Cancel | “Yes, cancel” / “Keep” | Until choice | n/a |
| `deleted` | DELETE API or local filter remove | Row gone from list | Immediate | Re-book |

## Partial / failed cases

| Case | Behaviour |
|---|---|
| Overlap | Refuse write; list conflicting `bookedBy` @ `startTime` |
| Empty name | “Add your name so colleagues know who booked it.” / server: “Name is required…” |
| Past date | “Past dates can’t be booked…” |
| API unreachable on boot | Load local seed/store; amber banner; `source=local` |
| Cancel missing id | 404 “Booking not found.” |
| Unknown asset id in URL | “That asset isn’t on this board.” |

## What marketing may say

- Confirm is fast on a healthy server — **not** “always under N seconds globally.”  
- Colleagues see updates on the order of the **5s poll** (plus focus refresh) — not realtime websockets.  
- No SLA that depends on staffing: nothing waits on a person.

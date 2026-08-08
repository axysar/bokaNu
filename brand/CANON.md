# CANON — bokaNu

One page of absolutes. Everything in the pack cites this; nothing contradicts it.  
Derived from shipped product + `docs/STUDIO.md`. Items marked **draft** need founder confirmation.

## 1. Positioning

For ops-minded teammates in small offices (about 10–80 people), **bokaNu** is the shared-resource booking board — rooms, desks, gear, vehicles, parking in one glanceable place — **because** whiteboards get erased, Slack threads scroll away, and calendar room-finders ignore everything that is not a meeting room.

## 2. The enemy

**The erased board** — hallway claims and overnight wipes that leave nobody sure what is free.  
*(Condition, not a competitor. Draft wording accepted for pack v0.1 — confirm or rewrite.)*

## 3. The two promises

| Kind | Promise |
|---|---|
| Functional | On one running server, a booking you confirm is visible to colleagues within seconds, and overlapping slots on the same asset are refused before write. |
| Emotional | You can trust the board more than the hallway — without creating an account. |

## 4. Decision filter

**Would a junior on a Friday still know who has this asset, without asking in Slack?** If no, it does not ship.

## 5. Hard gates

All must hold before a booking is on the board:

1. A non-empty trimmed `bookedBy` name is present.  
2. `assetId`, `date`, `startTime`, and `duration` are present and valid.  
3. `date` is today or later (past dates refused).  
4. The slot does not overlap an existing booking on the same asset and date.  
5. The write path succeeds (shared API or honest local fallback).  
6. Failure speaks in words — never a silent no-op that looks like success.

## 6. The never-list

1. Never require login for the v1 shared board.  
2. Never claim local-only / unreachable-API mode is office-wide truth.  
3. Never invent social proof, logos, or usage stats for marketing.  
4. Never publish fake pricing tiers or fake “enterprise” entitlements.  
5. Never show a blank busy state that looks like a booking without a name and time.  
6. Never treat cancel as undo-without-asking — confirm first.  
7. Never position bokaNu as a full workplace suite.  
8. Never ship a “striking finding every time” pattern — this product asserts board state, not vibes.  

*(Draft list for v0.1 — confirm.)*

## 7. Trust rules

- **Shared mode:** say so — everyone on this server sees the same bookings.  
- **Local fallback:** say so in caution colour — this browser only; do not market as synced.  
- **Conflicts:** name who and when (`bookedBy` at `startTime`); refuse the write.  
- **Absence:** say “Clear today”, “Quiet board”, or “Clear day — nothing booked yet” — never a mute grey number.  
- **Cancel:** anyone can cancel; the brand does not claim locks or ownership security.  
- **Stats:** counts of stored bookings only — not vanity badges.

## 8. What varies / what does not

| Varies | Does not vary |
|---|---|
| Asset catalog contents (names, count) | Core object shape: `Booking` fields |
| Shared vs local source | No-login board participation |
| Office language / locale (**todo**) | Honesty about sync limits |
| Which asset types an office uses | Conflict refusal on overlap |

## 9. Colour and voice semantics

| Token | Means | Never |
|---|---|---|
| Mist canvas | Calm office air | Loud tech gradients |
| Ink | Readable truth | Pure black for body |
| Pine | Primary action / identity | Caution or error |
| Amber | Caution / “N today” / local-only | Success celebration |
| Danger red | Destructive confirm | Idle chrome |

**Voice:** concrete, short, board metaphors. Prefer “It’s on the board.” over “Success!”.  
**Forbidden vocabulary:** Empower, Unlock, The future of…, seamless synergy, fabricated proof.  
**Owned:** board, clear today, on the board, shared asset, no signup, name only.

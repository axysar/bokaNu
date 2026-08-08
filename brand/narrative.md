# Narrative — bokaNu

Written tier. Compiles into site story, hire onboarding, and deck narrative.  
Voice constraints cite Canon; facts cite capability matrix.

## Three-act story

1. **From:** The office runs on a whiteboard, a Slack thread, or “I thought you had it.” By morning the board is wiped and the projector is a rumour.  
2. **Turn:** Put every shared thing — rooms, desks, gear, van, parking — on one no-login board. Leave your name. Conflicts are refused before the hallway finds out.  
3. **To:** The board stays true across the people using the same server. Booking is boring in the best way: glance, reserve, move on.

## Manifesto (short)

Keep the board true. Prefer a named refusal over a polite lie. Do not grow into a workplace suite by accident.

## Audience — four problems

| Layer | Problem |
|---|---|
| External | Double-booked rooms, missing gear, parking by shout |
| Internal | Embarrassment / friction of policing colleagues |
| Identity | “I’m the ops person who has to chase this” |
| Philosophical | Shared resources deserve shared truth without enterprise ceremony |

ICP (derived): ops-minded teammate, 10–80 person office. Trigger in `src/lib/brand.ts`.

## From → to

| From | To |
|---|---|
| Whiteboard / sticky | Persistent board on a server |
| Slack archaeology | Filterable list + calendar |
| Room-only calendar tools | Five asset types, one flow |
| Verbal claim | Named booking with conflict checks |
| Login to reserve a desk | Name only |

## Voice

**Owned:** board, clear today, on the board, shared asset, no signup, name only, conflicts blocked.  
**Forbidden:** Empower, Unlock, The future of…, seamless, synergy, fabricated proof, fake tiers, “secure lock” for bookings.  
**Patterns:** Short sentences. Concrete nouns. Admit limits (serverless, anyone-can-cancel).  
**Success microcopy:** “It’s on the board.”  
**Failure microcopy:** Name the fix (“Choose another time”), not the user’s character.

## Success measures

From `docs/STUDIO.md` (not invented):

- Quiet install: ≥10 real bookings / 5 workdays.  
- North-star: weekly bookings that are not seed data.  
- Inputs: time-to-first-booking, conflict blocks / week, cancel confirmations used.

## Message testing alternatives (draft)

| Id | Hero line | Buys | Costs |
|---|---|---|---|
| A | Book the room before the whiteboard does. | Tension + enemy | Slightly narrow (rooms) |
| B | One board for everything shared. | Breadth | Softer enemy |
| C | Name, time, done — no signup. | Friction removal | Less story |

**Shipped today:** A on home (`HomeClient`). Recommend keeping A; use B as support headline.

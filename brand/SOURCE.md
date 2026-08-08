# SOURCE — provenance for the bokaNu brand pack

Pack version: **0.1.0**  
Captured: **2026-08-08**  
Repo: [axysar/bokaNu](https://github.com/axysar/bokaNu)  
Commit: `79ac569f2a6c69a10b14059d14cfb8e26cb7dfaa`

Entry mode: **writable product repo** — facts below are derived from shipped source unless marked draft.

## Artifact → source map

| Artifact | Derived from |
|---|---|
| Product name, one-liner, ICP, alternatives, objections, CTAs | `src/lib/brand.ts`, `README.md`, `src/app/why/page.tsx` |
| Core object `Booking`, supporting `Asset`, `AssetType` | `src/lib/data.ts` |
| Booking invariants, conflict rules, past-date block, error copy | `src/lib/booking-store.server.ts`, `src/app/book/[id]/BookClient.tsx`, `src/app/api/bookings/route.ts` |
| Seed / local store keys, id format | `src/lib/bookings.ts` |
| Shared vs local sync, 5s poll | `src/hooks/useBookings.tsx`, `src/components/AppShell.tsx` |
| Surface inventory (routes) | `src/app/**/page.tsx`, `src/components/SiteNav.tsx` |
| Colour hex / semantic tokens | `src/app/globals.css` `:root` |
| Palette scales (pine/mist/ink/amber/teal) | `tailwind.config.js` |
| Type scale, space, motion, radius (JS mirror) | `src/lib/brand.ts` `tokens` |
| Fonts | `src/app/layout.tsx` (Fraunces, Figtree) |
| Component contracts & UI copy | `src/components/Button.tsx`, `States.tsx`, `TypeFilter.tsx`, `AssetMark.tsx`, pages |
| Positioning / launch / channels / north-star | `docs/STUDIO.md` |
| Honest limits (file store, serverless) | `README.md`, `docs/STUDIO.md` |
| Reach copy drafts (Slack / LinkedIn / email) | `docs/STUDIO.md` |
| Analytics events | **None in code** — `events.md` is a proposed taxonomy (draft) |

## How to re-sync

1. Check out the commit you want to align to.  
2. Diff `src/lib/data.ts` against `brand/booking.d.ts` and `brand/asset.d.ts`.  
3. Diff `src/app/globals.css` `:root` against `brand/tokens.json`.  
4. Walk `src/app` routes against `brand/INDEX.md` surface rows.  
5. Bump pack version in `CHANGELOG.md` and refresh this file’s commit SHA.

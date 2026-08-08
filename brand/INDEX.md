# INDEX — bokaNu brand pack

Pack version: **0.1.0** · Refreshed: **2026-08-08** · Source commit: `79ac569f…`  
Start here. Data files are source of truth; designed HTML twins live in `pages/`.

## How to read

| Reader | Start with |
|---|---|
| Coding agent / engineer | `CANON.md` → `booking.d.ts` → `tokens.json` → `contracts-states.md` |
| Founder / marketer | `CANON.md` → `pages/canon.html` → surfaces → `narrative.md` |
| New hire | `CANON.md` (one page) |
| Investor | `business-case.md` (gaps marked todo) |

## Inventory

| # | Name | Tier | File | Status | Owner |
|---|---|---|---|---|---|
| 0 | Provenance | meta | `SOURCE.md` | done | derived |
| 1 | Pack changelog | meta | `CHANGELOG.md` | done | pack |
| 2 | Canon (machine) | 0 | `CANON.md` | draft | founder confirm drafts |
| 3 | Canon (designed) | 0 | `pages/canon.html` | done | pack |
| 4 | Core object schema | 1 | `booking.d.ts` | done | derived |
| 5 | Asset catalog schema | 1 | `asset.d.ts` | done | derived |
| 6 | Design tokens | 1 | `tokens.json` | done | derived |
| 7 | Capability matrix | 1 | `capability-matrix.md` | done | derived |
| 8 | Lifecycle & job states | 1 | `lifecycle.md` | done | derived |
| 9 | Roles & permissions | 1 | `roles-permissions.md` | done | derived |
| 10 | Trust rules | 1 | `trust-rules.md` | done | derived |
| 11 | Content rules | 1 | `content-rules.md` | done | derived |
| 12 | Analytics events | 1 | `events.md` | draft | not instrumented |
| 13 | Design system (doc) | 1 | `design-system.md` | done | derived + draft art checks |
| 14 | Contracts & states | 1 | `contracts-states.md` | done | derived |
| 15 | Design system (designed) | 1 | `pages/design-system.html` | done | pack |
| 16 | Capability & lifecycle (designed) | 1 | `pages/capability-lifecycle.html` | done | pack |
| 17 | Contracts & states (designed) | 1 | `pages/contracts-states.html` | done | pack |
| 18 | Surfaces — Marketing | 2 | `pages/surfaces-marketing.html` | done | pack |
| 19 | Surfaces — Product | 2 | `pages/surfaces-product.html` | done | pack |
| 20 | Surfaces — Reach | 2 | `pages/surfaces-reach.html` | done | pack |
| 21 | Surfaces — Identity | 2 | `pages/surfaces-identity.html` | done | pack |
| 22 | Narrative | 3 | `narrative.md` + `pages/narrative.html` | done | draft voice confirm |
| 23 | Business case | 3 | `business-case.md` + `pages/business-case.html` | draft | numbers todo |
| 24 | Later (deferred) | L | `later.md` | done | pack |
| 25 | Pack navigator | meta | `pages/index.html` | done | pack |

## Surface depth (product routes)

| User order | Surface | Route | Depth | Status |
|---|---|---|---|---|
| 1 | Home / asset board | `/` | full | shipped |
| 2 | Why / evaluate | `/why` | panel | shipped |
| 3 | Book flow | `/book/[id]` | full | shipped |
| 4 | Saving | BookClient | panel | shipped |
| 5 | Result ceremony | BookClient success | full | shipped |
| 6 | Bookings list + cancel + CSV | `/bookings` | full | shipped |
| 7 | Calendar week | `/calendar` | full | shipped |
| 8 | Stats | `/stats` | panel | shipped |
| 9 | Shared / local banner | AppShell | panel | shipped |
| 10 | 404 | `not-found` | panel | shipped |
| — | Sign-up / billing / admin console | — | — | **cut** |
| — | Email / push | — | — | **cut → Later** |

## Open decisions (blocking canon lock)

1. **Enemy wording** — draft in Canon; confirm or rewrite.  
2. **Never-list** — draft in Canon; confirm.  
3. **Who pays** after free pilot — undecided (`docs/STUDIO.md`). Shared file API now exists; does that reopen value metric (seats vs assets)?  
4. **Serverless ephemeral FS** vs “shared board” — disclosed; still an deploy risk.  
5. **Anyone-can-cancel** — keep as social board, or add ownership later? Brand must not claim locks today.  
6. **`.env.example` MongoDB** unused while `data/bookings.json` is truth — remove aspirational env or schedule DB.  
7. **Duration** — UI select subset vs API `Number` — tighten API or document intentional openness.  
8. **Analytics** — `events.md` proposed; nothing fires in code yet.  
9. **Business case numbers** — unit economics, market size, hiring: `todo`, not invented.

## Status legend

`done` · `draft` · `todo` · `cut`

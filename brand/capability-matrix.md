# Capability / constraint matrix

Derived from shipped routes, API, and `README.md` / `docs/STUDIO.md`.  
Marketing may only claim cells that are `yes` or `conditional` with the condition stated.

Contexts:

- **Node** — long-running Node server with persistent disk (`data/bookings.json`)
- **Serverless** — ephemeral filesystem hosts
- **Local** — API unreachable; `localStorage` fallback
- **Mobile** — mobile browser
- **Tablet** — lobby tablet / shared machine (same as mobile/desktop browser)

| Capability | Node | Serverless | Local | Mobile | Tablet | Notes |
|---|---|---|---|---|---|---|
| View asset catalog | yes | yes | yes | yes | yes | Hardcoded `ASSETS` in client bundle |
| Filter by AssetType | yes | yes | yes | yes | yes | room/desk/equipment/vehicle/parking |
| Create booking with name | yes | conditional | yes | yes | yes | Serverless: writes may not persist across instances |
| Conflict block on overlap | yes | conditional | yes | yes | yes | Client always; server on API path |
| Block past dates | yes | yes | yes | yes | yes | Client + server |
| Shared multi-device truth | yes | no | no | yes* | yes* | *only if hitting same Node instance |
| 5s poll refresh | yes | conditional | no | yes | yes | Shared source only |
| Cancel any booking | yes | conditional | yes | yes | yes | No auth; confirm UI |
| Export CSV | yes | yes | yes | yes | yes | Client-side from loaded rows |
| Calendar week view (Mon–Fri, 07–19) | yes | yes | yes | yes | yes | Empty slot → home with date/time |
| Stats pulse (counts) | yes | yes | yes | yes | yes | Stored bookings only |
| Remember display name | yes | yes | yes | yes | yes | `localStorage` key `bokanu-display-name` |
| Login / SSO | no | no | no | no | no | Never-list for v1 |
| Per-user ownership lock | no | no | no | no | no | Anyone can cancel |
| Billing / plans | no | no | no | no | no | Free pilot; no fake tiers |
| Email / push notifications | no | no | no | no | no | Later |
| Editable asset admin | no | no | no | no | no | Catalog hardcoded |
| Offline-first PWA | no | no | conditional | no | no | Local fallback is not a designed offline product |
| Analytics events | no | no | no | no | no | Taxonomy proposed in `events.md` only |

## Claim rules

- “Everyone sees the same bookings” → only with **Node** shared store (or equivalent durable DB).  
- “No signup” → always true today.  
- “Conflicts blocked” → true on client; durable enforcement needs server write path.  
- Do not claim Google-Calendar parity, workplace-suite breadth, or multi-region SaaS.

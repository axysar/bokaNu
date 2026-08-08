# Roles, permissions, and sharing

Derived from product behaviour: **there is no authentication**.

## Roles

| Role | How you get it | Notes |
|---|---|---|
| Board participant | Open the URL | Only role that exists |
| Asset owner | — | **does not exist** |
| Admin / ops console | — | **does not exist** |
| Authenticated user | — | **does not exist** (never-list for v1) |

## Permission matrix

| Action | Board participant |
|---|---|
| View assets | yes |
| View all bookings | yes |
| Create booking | yes (must supply `bookedBy`) |
| Edit booking in place | **no** (cancel + re-book) |
| Cancel own booking | yes |
| Cancel others’ booking | yes (social board; confirm required) |
| Export CSV | yes |
| Revoke others’ access | n/a (no accounts) |
| Share via public link | yes — the deployment URL *is* the share |
| Delete account | n/a |
| Change catalog | **no** (code change) |

## Sharing model

- **Share unit:** the server URL (and optionally a lobby tablet open to it).  
- **No share tokens, magic links, or row-level security.**  
- Display name hint stored only in the browser (`bokanu-display-name`) — not an identity provider.

## Brand implication

Do not design admin screens or “only you can cancel” copy. Trust comes from **visible names** and **social norms**, not locks.

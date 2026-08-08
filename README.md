# bokaNu

> Book shared rooms, desks, and gear without the whiteboard that gets erased.

**One-liner:** bokaNu helps small offices book shared resources without login friction or hallway claims.

## What works

- Shared server store (`data/bookings.json` via `/api/bookings`) — multi-device on one deployment
- Local fallback if the API is unreachable
- 15 assets with **Clear today / N today**
- Conflict detection (client + server); past dates blocked; confirm-to-cancel
- Calendar empty-slot → pick asset → book
- CSV export on Bookings
- Positioning at `/why` · Studio kit in `docs/STUDIO.md`
- Brand pack in [`brand/`](./brand/INDEX.md) (Canon, schemas, tokens, designed pages)

## Brand pack

Machine-readable brand programme derived from this codebase:

- Start at [`brand/INDEX.md`](./brand/INDEX.md)
- Core object: [`brand/booking.d.ts`](./brand/booking.d.ts)
- Designed pages: open [`brand/pages/index.html`](./brand/pages/index.html) in a browser
- Provenance: [`brand/SOURCE.md`](./brand/SOURCE.md)

## Stack

Next.js 14 · TypeScript · Tailwind · Fraunces + Figtree · Node file store

## Quick start

```bash
npm install
npm run smoke
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Bookings persist in `data/bookings.json` (gitignored).

## Honest limit

File store works for a self-hosted / long-running Node server. Ephemeral serverless disks need a real database next.

## License

MIT

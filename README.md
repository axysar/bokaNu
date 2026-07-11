# bokaNu

> Book shared rooms, desks, and gear without the whiteboard that gets erased.

**One-liner:** bokaNu helps small offices book shared resources without login friction or hallway claims.

## What works

- 15 assets with clear **Clear today / N today** signals
- Book with name (remembered), date, time, duration — **persisted in this browser**
- Conflict detection; past dates blocked; confirm-to-cancel
- Calendar + bookings share one store
- Positioning page at `/why`
- Design tokens + accessible states (`docs/STUDIO.md`)

## Stack

Next.js 14 · TypeScript · Tailwind · Fraunces + Figtree

## Quick start

```bash
npm install
npm run smoke
npm run dev
```

## Honest limit

Bookings live in `localStorage` until shared storage ships. Pilot on a shared machine/tablet, or treat as a single-browser board.

## License

MIT

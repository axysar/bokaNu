# bokaNu

> **Multi-asset booking platform.** Rooms, desks, equipment, vehicles, parking — one calm interface, zero logins.

## Motivation

Every office has shared resources, but booking them is painful: somebody reserves the meeting room on a whiteboard that gets erased, parking spots claimed verbally, the projector that "nobody is using" vanishes. **bokaNu** (*boka nu* — Swedish for "book now") fixes this with a single, no-auth booking board anyone can use.

## What works now

- Browse 15 shared assets with **today’s availability** at a glance
- Book with name, date, time, and duration — **persisted in the browser** (localStorage)
- **Conflict detection** blocks overlapping reservations on the same asset
- Shared bookings list with confirm-to-cancel
- Weekly calendar fed by the same live store (seeded relative to today)
- Stats that reflect real stored bookings, not decorative numbers

## Architecture

```
Next.js 14 (App Router) + TypeScript + Tailwind
├── Assets / Book / Bookings / Calendar / Stats
├── src/lib/data.ts       types, assets, conflict helpers
├── src/lib/bookings.ts   seed + localStorage persistence
└── src/hooks/useBookings.ts  client store hook
```

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Roadmap

- [ ] Shared persistent storage (DB) so the whole office sees one truth
- [ ] Real-time sync across devices
- [ ] Recurring bookings
- [ ] Notifications (email / Slack)
- [ ] Admin panel for asset management

## License

MIT

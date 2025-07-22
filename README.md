# bokaNu

> **Multi-asset booking platform.** Rooms, desks, equipment, vehicles, parking — one interface, zero logins.

## Motivation

Every office has shared resources, but booking them is painful: somebody reserves the meeting room on a whiteboard that gets erased, parking spots claimed verbally, the projector that "nobody is using" vanishes. **bokaNu** fixes this with a single, no-auth booking system that anyone can use.

## Architecture

```
┌─────────────────────────────────────────────────┐
│  Next.js 14 Frontend (App Router)               │
│  ┌──────────┬───────────┬──────────┬──────────┐  │
│  │  Assets  │  Booking  │ Calendar │  Stats   │  │
│  │  (Home)  │  Form     │  Weekly  │ Overview │  │
│  └──────────┴───────────┴──────────┴──────────┘  │
│                                                   │
│  Data Layer: src/lib/data.ts + bookings.ts        │
│  (static data, ready for API/DB swap)             │
└─────────────────────────────────────────────────┘
```

## Features

| Feature | Description |
|---------|-------------|
| �� Multi-type assets | Rooms, desks, equipment, vehicles, parking |
| 📅 Weekly calendar | 7am–7pm grid with per-type filtering |
| 🔍 Type filters | One-click filtering across all pages |
| ✅ Instant booking | Name, date, time, done |
| ❌ Cancellation | Remove bookings from the list |
| 📊 Stats dashboard | Asset counts, avg duration, type breakdown |
| 🔑 No auth required | No signup, no login, just book |
| 📱 Responsive | Works on mobile, tablet, and desktop |

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.3 |
| Font | Inter (Google Fonts) |
| Icons | Native emoji |

### Evolution

| Year | Stack | Milestone |
|------|-------|-----------|
| 2019 | Express + EJS + Bootstrap 4 + MongoDB | Initial prototype |
| 2020 | + FullCalendar 3 + jQuery | Calendar view |
| 2021 | React 17 (CRA) + React Router v5 | SPA migration |
| 2023 | Next.js 14 + Tailwind CSS + TS | Full rewrite |
| 2024 | + Calendar + Stats pages | Feature expansion |
| 2025 | Refined UX, filters, cancellation | Polish |

## Pages

1. **Home** (`/`) — Hero, stats, feature pills, filterable asset grid
2. **Book** (`/book/:id`) — Booking form with date/time/duration
3. **Bookings** (`/bookings`) — All bookings list with type filter + cancel
4. **Calendar** (`/calendar`) — Weekly timeline with type filter + week nav
5. **Stats** (`/stats`) — Asset/booking counts, avg duration, type breakdown

## Quick Start

```bash
# Clone
git clone https://github.com/itsaxay/bokaNu.git
cd bokaNu

# Install
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with nav + footer
│   ├── page.tsx           # Landing page + asset grid
│   ├── globals.css        # Tailwind base styles
│   ├── book/[id]/
│   │   └── page.tsx       # Booking form
│   ├── bookings/
│   │   └── page.tsx       # Bookings list
│   ├── calendar/
│   │   └── page.tsx       # Weekly calendar
│   └── stats/
│       └── page.tsx       # Stats dashboard
├── lib/
│   ├── data.ts            # Asset definitions + type config
│   └── bookings.ts        # Booking mock data + helpers
└── components/           # (reserved for future UI components)
```

## Assets

| Name | Type | Location | Capacity |
|------|------|----------|----------|
| Meeting Room A | Room | Floor 1 | 8 |
| Meeting Room B | Room | Floor 1 | 4 |
| Board Room | Room | Floor 2 | 16 |
| Phone Booth 1 | Room | Floor 1 | 1 |
| Phone Booth 2 | Room | Floor 2 | 1 |
| Hot Desk 1–3 | Desk | Open Area | 1 |
| Projector | Equipment | Storage | — |
| Webcam Kit | Equipment | IT Room | — |
| Company Van | Vehicle | Garage | 5 |
| E-Bike | Vehicle | Bike Room | 1 |
| Parking A1/A2 | Parking | Basement | 1 |
| Parking B1 | Parking | Ground | 1 |

## Roadmap

- [ ] Persistent storage (MongoDB / Prisma)
- [ ] Real-time availability checking
- [ ] Recurring bookings
- [ ] Email/Slack notifications
- [ ] Admin panel for asset management
- [ ] Export bookings to CSV

## License

MIT

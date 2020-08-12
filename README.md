# bokaNu

> Multi-asset booking platform. Book rooms, desks, equipment, vehicles — anything.

No login needed. Just pick, click, book.

## Stack

- **Backend:** Node.js + Express
- **Views:** EJS + Bootstrap 4
- **Database:** MongoDB + Mongoose
- **Calendar:** FullCalendar 3 + jQuery

## Features

- 📋 Asset listing with type badges (room, desk, equipment, vehicle, parking)
- 📅 Calendar view with weekly/monthly/daily modes
- 🔍 Availability checker per asset per day
- ✅ Booking form with duration selection
- 🚫 Double-booking prevention (DB-level unique index)
- 🌱 Seed script with 15 sample assets

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/assets | List all assets |
| POST | /api/assets | Create an asset |
| GET | /api/bookings | List bookings (filter: ?asset=, ?date=) |
| POST | /api/bookings | Create a booking |
| DELETE | /api/bookings/:id | Cancel a booking |
| GET | /api/availability | Availability for a day (?date=, ?type=) |

## Quick Start

```bash
npm install
npm run seed
npm run dev
```

## License

MIT

# bokaNu

> Multi-asset booking platform. No login, no fuss.

## Stack

| Layer | Tech |
|-------|------|
| Backend | Node.js + Express |
| Frontend | React 17 (CRA) + React Router v5 |
| Database | MongoDB + Mongoose |
| Calendar | FullCalendar 3 (legacy view) |
| Styling | Custom CSS |

## Features

- 🏢 Multi-type assets (rooms, desks, equipment, vehicles, parking)
- 📅 Weekly timeline view
- 🔍 Type-based filtering
- ✅ One-click booking — no auth required
- 🚫 Double-booking prevention
- ❌ Booking cancellation

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/assets | List assets (filter: ?type=) |
| POST | /api/assets | Create asset |
| GET | /api/bookings | List bookings |
| POST | /api/bookings | Book an asset |
| DELETE | /api/bookings/:id | Cancel booking |
| GET | /api/availability | Day availability |

## License

MIT

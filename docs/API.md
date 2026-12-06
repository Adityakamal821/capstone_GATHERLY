# EventX REST API quick reference

Base URL: `http://localhost:5000/api`

Protected endpoints require `Authorization: Bearer <JWT>`.

## Health and authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health |
| POST | `/auth/signup` | Public | Create customer account (`name`, `email`, `password`) |
| POST | `/auth/login` | Public | Login (`email`, `password`) |
| GET | `/auth/me` | JWT | Current user |
| GET | `/auth/github` | Public, optional | Start GitHub OAuth |

## Events

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/events` | Public | List approved events; supports `q`, `category`, `location`, `sort`, `page`, `limit` |
| GET | `/events/:id` | Public | Event detail |
| POST | `/events` | Organizer/Admin | Submit event for approval |
| GET | `/organizer/events` | Organizer/Admin | Current organizer's events |
| PATCH | `/events/:id` | Organizer/Admin | Update own event; sends it back for approval |
| DELETE | `/events/:id` | Organizer/Admin | Delete event or mark cancelled if tickets sold |

Example event body:

```json
{
  "title": "Campus Hackathon",
  "description": "A 24-hour buildathon for student teams.",
  "category": "Technology",
  "image": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200",
  "venue": "Innovation Hall",
  "location": "Gurugram, Haryana",
  "startsAt": "2027-02-20T09:00:00.000Z",
  "endsAt": "2027-02-21T09:00:00.000Z",
  "price": 199,
  "capacity": 120
}
```

## Bookings and notifications

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/bookings` | JWT | Book tickets (`eventId`, `quantity` 1–10) |
| GET | `/bookings/me` | JWT | Current user's bookings |
| PATCH | `/bookings/:id/cancel` | JWT owner | Cancel future confirmed booking |
| GET | `/notifications` | JWT | Current user's notifications |
| PATCH | `/notifications/:id/read` | JWT owner | Mark notification read |

## Admin

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/admin/overview` | Admin | Platform totals |
| GET | `/admin/users` | Admin | List users |
| PATCH | `/admin/users/:id/status` | Admin | Enable/disable user (`isActive`) |
| PATCH | `/admin/users/:id/role` | Admin | Change customer/organizer role (`role`) |
| GET | `/admin/events/pending` | Admin | Pending events |
| PATCH | `/admin/events/:id/moderate` | Admin | Approve/reject (`status`, optional `rejectionReason`) |
| GET | `/admin/bookings` | Admin | Recent bookings |

## Socket.IO events

Connect to the backend origin with `auth: { token: '<JWT>' }`.

- Client emits `event:watch` with an event ObjectId to join its availability room.
- Server emits `event:availability` with `{ eventId, available }` after booking/cancellation.
- Server emits `notification:new` to the user's private room after booking.
- Server emits `event:moderated` to an organizer when an admin approves/rejects an event.

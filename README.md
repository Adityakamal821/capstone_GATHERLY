# Gatherly — Full-Stack Event Discovery & Ticket Booking

Gatherly is a React + Node/Express + MongoDB Atlas capstone application. It includes event discovery, organizer event submission, admin moderation, JWT authentication, optional GitHub OAuth, ticket booking with atomic inventory updates, QR tickets, email notifications, and Socket.IO availability/notification events.

> **Important:** MongoDB Atlas is the hosted database. Authentication is implemented by the Express API using bcrypt password hashes and signed JWTs. MongoDB Atlas does not itself issue the application's JWTs.

## 1. Requirements

- Node.js 20 or newer (Node 22 LTS recommended)
- npm 10 or newer
- MongoDB Atlas account and a database user
- Git (recommended)
- Thunder Client or Postman for API testing

## 2. Project structure

```text
Gatherly/
├── Backend/
│   ├── src/
│   │   ├── config/       # MongoDB connection
│   │   ├── controllers/  # Request/business logic
│   │   ├── middleware/   # JWT/RBAC and error handling
│   │   ├── models/       # Mongoose schemas
│   │   ├── routes/       # REST endpoints and optional GitHub OAuth
│   │   ├── services/     # Email service
│   │   └── server.js     # HTTP + Socket.IO server
│   └── .env.example
├── Frontend/
│   ├── src/components/  # Reusable UI and layouts
│   ├── src/context/     # Authentication context
│   ├── src/pages/       # Public, customer, organizer and admin pages
│   └── .env.example
└── docs/API.md
```

## 3. Configure MongoDB Atlas

1. Sign in to https://www.mongodb.com/atlas and create a free/shared cluster.
2. Under **Database Access**, create a database user and strong password. This is a database credential, not an Gatherly user account.
3. Under **Network Access**, add your current IP address. For temporary development only, `0.0.0.0/0` permits access from any IP; remove it and restrict access before production.
4. Open **Connect → Drivers**, choose Node.js, and copy the connection string.
5. Replace `<username>`, `<password>` and the cluster host. Keep the database name `eventx`, e.g. `mongodb+srv://.../eventx?retryWrites=true&w=majority`.
6. If the password contains special characters, URL-encode them before placing it in the URI.

## 4. Configure environment files

### Backend

```powershell
cd Backend
Copy-Item .env.example .env
```

Edit `Backend/.env` and set:

- `MONGODB_URI`: Atlas connection string.
- `JWT_SECRET`: a random secret of at least 32 characters. Generate one with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
- `CLIENT_URL=http://localhost:5173`.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: seed administrator credentials. Change the example password before using the app.

Email and GitHub OAuth variables are optional for local development. Without SMTP, booking confirmation is printed to the backend console. Without GitHub OAuth credentials, the GitHub button's route is not registered; email/password JWT login still works.

### Frontend

```powershell
cd ..\Frontend
Copy-Item .env.example .env
```

Set `VITE_API_URL=http://localhost:5000/api` and `VITE_SOCKET_URL=http://localhost:5000` if your backend uses the default port.

## 5. Install and run (Windows PowerShell)

Open **two separate terminals** from the `Gatherly` project folder.

**Terminal 1 — backend**

```powershell
cd Backend
npm install
npm run seed
npm run dev
```

The API should report that MongoDB is connected and listen at `http://localhost:5000`.

**Terminal 2 — frontend**

```powershell
cd Frontend
npm install
npm run dev
```

Open http://localhost:5173.

If PowerShell blocks `npm.ps1`, use `npm.cmd install`, `npm.cmd run seed`, and `npm.cmd run dev`, or use Command Prompt instead. Do not change the machine-wide execution policy just for this project.

## 6. Seeded demo accounts

Run `npm run seed` in Backend after configuring Atlas. It creates the accounts only if they do not already exist and adds sample events when the Events collection is empty.

| Role | Email | Password |
|---|---|---|
| Admin | value from `ADMIN_EMAIL` (default `admin@eventx.local`) | value from `ADMIN_PASSWORD` (default `ChangeMe123!`) |
| Organizer | `organizer@eventx.local` | `Organizer123!` |

Create a customer account through the Sign Up page. **Change seeded passwords and never use these defaults in a public deployment.**

## 7. Main user journey

1. Sign up as a customer, or log in with a seeded account.
2. Browse approved events from **Explore Events**.
3. Open an event and book 1–10 tickets.
4. A successful booking receives a unique booking code and QR code; the ticket is visible in **Dashboard → My bookings**.
5. A new signup receives the customer role. Sign in as admin and use Administration → User management to change a customer role to organizer. The seeded organizer account is also available for demonstrations.
6. Sign in as organizer, submit an event, then sign in as admin and approve it.
7. Open the approved event in two browser sessions to observe Socket.IO availability updates when a booking is made.

## 8. GitHub OAuth setup (optional)

1. Create a GitHub OAuth App in GitHub Developer Settings.
2. Set Homepage URL to `http://localhost:5173`.
3. Set Authorization callback URL to `http://localhost:5000/api/auth/github/callback`.
4. Add `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, and `GITHUB_CALLBACK_URL` to `Backend/.env`.
5. Restart the backend. The GitHub login button will now complete OAuth and return a JWT to the frontend callback route.

For production, use HTTPS and exact production callback URLs. Review GitHub app permissions and account-email privacy before deployment.

## 9. Email configuration (optional)

Set SMTP values in `Backend/.env`. For example, use a transactional email provider's SMTP credentials. Do not commit SMTP credentials. Gmail requires an app password when using SMTP with an account that has 2-Step Verification. Booking creation is not rolled back if email delivery fails; the backend logs the delivery error.

## 10. API and testing

See [`docs/API.md`](docs/API.md) for endpoints and example requests. Health check: `GET http://localhost:5000/api/health`.

Use Thunder Client:
- Signup/login: `POST /api/auth/signup` or `POST /api/auth/login`.
- Copy `token` from the response.
- For protected routes add `Authorization: Bearer <token>`.
- Use organizer/admin demo accounts for role-protected routes.

Backend checks: `cd Backend; npm test` (currently a basic Node test-runner smoke check). Frontend production build: `cd Frontend; npm run build`.

## 11. Deployment overview

- **Database:** MongoDB Atlas.
- **Backend:** Render, Railway, or another Node host. Build/install: `npm install`; start: `npm start`; set all backend environment variables in the host dashboard.
- **Frontend:** Vercel or Netlify. Build: `npm install && npm run build`; output directory: `dist`; set `VITE_API_URL` and `VITE_SOCKET_URL` to the deployed API origin.
- Update backend `CLIENT_URL` to the deployed frontend origin. Add deployed GitHub callback URL if OAuth is enabled.
- Ensure the hosting provider supports persistent WebSocket connections for Socket.IO.
- Never upload `.env`, credentials, or database connection strings to GitHub.

## 12. Security and known scope boundaries

- Passwords are hashed with bcrypt; raw passwords are never returned.
- JWT-protected APIs reload the user from the database and enforce role checks server-side.
- Booking inventory is reserved using a conditional atomic MongoDB update, so concurrent requests cannot oversell the same capacity.
- API has Helmet, CORS allow-listing, JSON size limits and a basic rate limit.
- QR codes identify a booking code; this starter does **not** include a staffed ticket-scanning/check-in interface or payment gateway. The booking flow is a demonstration reservation, not a paid transaction.
- No password reset, refund/payment processing, organizer self-service role request, or full chat module is included in this initial capstone build.
- Before production, add automated integration tests, refresh-token/session strategy, stronger rate limits on auth, audit logging, payment provider integration if required, and operational monitoring.

## 13. Troubleshooting

- **MongoDB connection timeout:** check Atlas Network Access allow-list, database username/password, URI encoding, and cluster status.
- **Authentication required / 401:** log in again; check the `Authorization: Bearer ...` header and JWT secret consistency.
- **403 Forbidden:** the logged-in account does not have the role required by that route.
- **CORS error:** make `CLIENT_URL` exactly match the frontend origin including scheme and port, then restart backend.
- **Socket does not connect:** verify `VITE_SOCKET_URL`, backend availability, token validity and WebSocket support on the host.
- **GitHub button unavailable:** OAuth environment variables must both be set; restart backend after changing `.env`.
- **No email received:** SMTP is optional; inspect backend console or configure valid SMTP settings.
- **No events:** seed the database or create an event as organizer and approve it as admin.

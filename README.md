# HealthSnap

Track your blood test results over time, with reference ranges and trend charts.

**Stack:** Next.js (App Router) · PostgreSQL 16 · Drizzle ORM · Auth.js (Google OAuth) · Tailwind + shadcn/ui · Recharts · Docker Compose

## Running with Docker

The app and its database both run in Docker on this machine.

| Service   | What it does                                                    | Host port |
|-----------|-----------------------------------------------------------------|-----------|
| `db`      | PostgreSQL 16, data in the `healthsnap_pgdata` volume           | 5434      |
| `migrate` | Applies migrations in `drizzle/`, seeds test types, then exits  | —         |
| `app`     | Next.js standalone server                                       | 3006      |

### 1. Create a Google OAuth client

In the [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create an OAuth 2.0 Client ID (type: Web application) and add the authorized redirect URI:

- `https://healthsnap.jakecrane.com/api/auth/callback/google` (the public site)
- `http://localhost:3006/api/auth/callback/google` (the Docker app opened directly)

(Add `http://localhost:3000/api/auth/callback/google` too if you use `npm run dev`.)

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` and `AUTH_SECRET` (`openssl rand -base64 33`). Compose reads `.env` and/or `.env.local`; `DATABASE_URL` is overridden inside the containers.

### 3. Start it

```bash
docker compose up -d --build
```

Open [http://localhost:3006](http://localhost:3006) and sign in with Google.

Ports can be changed with `HEALTHSNAP_PORT` / `HEALTHSNAP_DB_PORT`. If the app is served under another URL (domain, reverse proxy), set `HEALTHSNAP_URL` to it so OAuth redirects back to the right place. These three go in `.env`, not `.env.local`: Compose only reads `.env` when filling in `docker-compose.yml`. For the public site:

```bash
echo 'HEALTHSNAP_URL=https://healthsnap.jakecrane.com' >> .env
docker compose up -d app
```

Without it, sign-in on the public site sends Google a `localhost` redirect and fails.

After code changes, rebuild with `docker compose up -d --build`. The containers restart automatically with Docker (`restart: unless-stopped`).

## Local development

Run only the database in Docker and the app on the host:

```bash
docker compose up -d db
npm install
npm run db:migrate && npm run db:seed
npm run dev   # http://localhost:3000
```

## Database scripts

- `npm run db:generate` — generate a SQL migration in `drizzle/` after changing `src/db/schema.ts`. Commit it; the `migrate` container applies it on the next `docker compose up`.
- `npm run db:migrate` — apply migrations to the database in `DATABASE_URL`.
- `npm run db:push` — push the schema directly without a migration (quick experiments only).
- `npm run db:studio` — open Drizzle Studio to browse/edit data.
- `npm run db:seed` — (re-)seed the default test-type catalog.

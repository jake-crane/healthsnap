# HealthSnap

Track your blood test results over time, with reference ranges and trend charts.

**Stack:** Next.js (App Router) · Neon (serverless Postgres) · Drizzle ORM · Auth.js (Google OAuth) · Tailwind + shadcn/ui · Recharts

## Setup

### 1. Create a Neon database

1. Create a free project at [neon.tech](https://neon.tech).
2. Copy the connection string from the Neon dashboard (**Connect** button). It looks like:
   `postgresql://user:password@ep-example-123456.us-east-2.aws.neon.tech/neondb?sslmode=require`

### 2. Create a Google OAuth client

1. In the [Google Cloud Console](https://console.cloud.google.com/apis/credentials), create an OAuth 2.0 Client ID (type: Web application).
2. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google` (local dev)
   - `https://<your-vercel-domain>/api/auth/callback/google` (production, add after first deploy)
3. Copy the Client ID and Client Secret.

### 3. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in `DATABASE_URL`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`. Generate `AUTH_SECRET` with:

```bash
npx auth secret
```

### 4. Push the database schema and seed reference data

```bash
npm run db:push   # creates tables in Neon from src/db/schema.ts
npm run db:seed   # seeds the common test-type catalog (lipid panel, CBC, etc.)
```

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in with Google.

## Database scripts

- `npm run db:push` — push the current schema straight to the database (fastest for solo/hobby dev).
- `npm run db:generate` — generate SQL migration files from schema changes (use if you want tracked migrations instead of `db:push`).
- `npm run db:migrate` — apply generated migrations.
- `npm run db:studio` — open Drizzle Studio to browse/edit data.
- `npm run db:seed` — (re-)seed the default test-type catalog.

## Deploying to Vercel

1. Push this repo to GitHub and import it into Vercel.
2. Add the same environment variables (`DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`) in the Vercel project settings.
3. After the first deploy, add the production callback URL (`https://<your-domain>/api/auth/callback/google`) to the Google OAuth client's authorized redirect URIs.
4. Run `npm run db:push` (pointed at your Neon database) once to create tables, and `npm run db:seed` to load the default test-type catalog.

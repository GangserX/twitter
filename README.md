# Mini Twitter Clone

Minimal Twitter-like social feed built with:

- Next.js 14 (App Router, Server Actions)
- TypeScript
- NextAuth (credentials) + Prisma Adapter
- Prisma + SQLite (dev) – easy to swap to Postgres later
- Tailwind CSS
- Zod for input validation

## Features (MVP)

- Sign up / Sign in (username + password)
- Create posts (280 char limit)
- Home feed (your posts + people you follow)
- Like / Unlike posts
- Follow / Unfollow users (API ready – UI follow button can be added next)

## Getting Started

1. Copy env file:
```
cp .env.example .env
```
2. (Optional) Update `NEXTAUTH_SECRET` with a long random string.
3. Install deps & generate Prisma client:
```
npm install
npx prisma migrate dev --name init
```
4. Run dev server:
```
npm run dev
```
Visit http://localhost:3000

## Project Structure

```
app/                # App Router pages & API routes
components/         # Reusable UI pieces
lib/                # Auth & Prisma utilities + server actions
prisma/             # Prisma schema
```

## Switching to Postgres

Update `DATABASE_URL` in `.env` (e.g. with Neon / Supabase) then run:
```
npx prisma migrate deploy
```

## Next Improvements

- User profile pages (`/u/[username]`)
- Follow button UI + counts
- Image uploads (S3 / UploadThing)
- Realtime (WebSockets or polling / incremental revalidation)
- Rate limiting & spam protection
- Enhanced optimistic updates & caching
- Tests (unit + e2e) with Vitest / Playwright

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server |
| `npm run build` | Prod build |
| `npm start` | Start prod server |
| `npm run prisma:migrate` | Create / run migration (dev) |
| `npm run prisma:generate` | Generate Prisma client |

---

Enjoy hacking! Add a message if you want more features scaffolded.

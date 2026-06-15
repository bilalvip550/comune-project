# comune-project

الموقع الرسمي لجماعة الفقيه بن صالح — Commune de Fkih Ben Salah

## Stack

- Next.js 14 (App Router)
- TypeScript
- Supabase (PostgreSQL + Auth + Storage)
- Tailwind CSS + shadcn/ui-style components
- Arabic RTL (Cairo font)

## Getting Started

1. Copy environment variables:

```bash
cp .env.local.example .env.local
```

2. Fill in your Supabase credentials in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

3. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

- `src/app/(public)/` — Public website pages
- `src/app/admin/` — Admin dashboard (`/admin/*`)
- `src/components/` — UI and feature components
- `src/lib/supabase/` — Supabase clients and queries
- `src/middleware.ts` — Protects `/admin/*` routes

## Supabase Setup

Ensure these storage buckets exist:
- `news-covers`
- `members`
- `projects`

Enable RLS policies for public read on published content and authenticated admin write.

## Deploy

Deploy to Vercel and add the same environment variables.

## Admin Access

- Login: `/login`
- Dashboard: `/admin/dashboard`

Create admin users via Supabase Auth dashboard.

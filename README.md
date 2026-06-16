# comune-project

الموقع الرسمي لجماعة الفقيه بن صالح — Commune de Fkih Ben Salah

## Stack

- Next.js 14 (App Router)
- TypeScript
- MySQL (Database)
- Tailwind CSS + shadcn/ui-style components
- Arabic RTL (Cairo font)

## Getting Started

1. Copy environment variables:

```bash
cp .env.local.example .env.local
```

2. Fill in your MySQL credentials in `.env.local`:

```
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DATABASE=fkih_ben_salah
JWT_SECRET=supersecretjwtkey_change_in_production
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
- `src/lib/db/` — MySQL clients and queries
- `src/middleware.ts` — Protects `/admin/*` routes

## MySQL Setup

Run the `mysql_schema.sql` file in your local MySQL instance to create the database schema.

## Deploy

Deploy to Vercel and add the same environment variables.

## Admin Access

- Login: `/login`
- Dashboard: `/admin/dashboard`

Create admin users manually via the database.

# Jonan Akandwanaho — Portfolio

Personal portfolio for **Jonan Akandwanaho**, Software Engineer.
Built with Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, and Postgres.

**Live:** _set `SITE_URL` in your environment after first deploy_
**GitHub:** https://github.com/RWANGOGA/jonan-portifolio

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Font | Inter via `next/font` (self-hosted) |
| Database | Postgres (Neon-ready) via `pg` |
| Auth | JWT session cookie (`jose`) + `bcryptjs` passwords |
| Contact | Formspree (client-side) with a `mailto:` fallback |
| Uploads | Project covers stored in Postgres and served from `/uploads/...` |
| Deployment | Vercel |

---

## Features

- **Public site** — home, about, filterable work grid, contact form.
- **Booking requests** — `/book` creates a `PENDING` booking, optionally linked
  to the signed-in client. The owner is notified through Formspree.
- **Client portal** — `/portal` shows a signed-in client their own bookings.
- **Admin dashboard** — `/admin` manages published projects, cover images,
  bookings, and (for the owner) staff accounts.
- **Database-driven content** — projects are served from Postgres, not hardcoded.

### Roles

| Role | Access |
|---|---|
| `ADMIN` | Everything, including team management |
| `STAFF` | Projects and bookings |
| `CLIENT` | Client portal only |

The first visit to `/setup` creates the owner (`ADMIN`) account. The page stops
working as soon as an admin or staff account exists.

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — metadata, font, Nav, Footer
│   ├── page.tsx                # Home — featured projects from Postgres
│   ├── about/page.tsx          # About
│   ├── work/                   # Work grid (client filter) + server page
│   ├── contact/page.tsx        # Formspree form + mailto fallback
│   ├── book/                   # Public booking request + server action
│   ├── portal/page.tsx         # Client booking portal
│   ├── admin/                  # Dashboard: projects, bookings, team
│   ├── (auth)/                 # login, signup, first-run setup
│   ├── uploads/[...path]/      # Serves cover images from Postgres
│   ├── sitemap.ts / robots.ts  # SEO
│   └── opengraph-image.tsx     # Generated OG/Twitter share image
├── components/                 # Nav, Footer, forms, cards, admin UI
└── lib/
    ├── db.ts                   # Pooled Postgres client + transactions
    ├── projects.ts             # Project repository
    ├── bookings.ts             # Booking repository
    ├── auth.ts                 # Sessions, guards, password hashing
    ├── rate-limit.ts           # Postgres-backed rate limiting
    ├── notify.ts               # Formspree booking notifications
    ├── uploads.ts              # Image storage in Postgres
    └── data.ts                 # Static profile copy
db/
├── migrations/                 # Ordered SQL migrations
└── seed/projects.json          # Seed projects (applied once)
scripts/migrate.mjs             # Applies migrations + seed
```

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and fill in values
cp .env.example .env.local

# 3. Apply migrations and seed the first projects
npm run db:migrate

# 4. Start the dev server
npm run dev
```

Open http://localhost:3000. On a fresh database, visit `/setup` once to create
the owner account.

For a local database without Docker, any Postgres instance works —
`DATABASE_URL=postgresql://user:password@localhost:5432/portfolio`.

---

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes | Postgres connection string (pooled for the app) |
| `DATABASE_URL_DIRECT` | No | Direct connection used by migrations; falls back to `DATABASE_URL` |
| `AUTH_SECRET` | Yes (production) | Signs the session cookie — `openssl rand -base64 32` |
| `SITE_URL` | No | Canonical URL; Vercel's production URL is used as a fallback |
| `NEXT_PUBLIC_FORMSPREE_ID` | No | Formspree form ID for the contact form and booking emails |
| `FORMSPREE_BOOKING_ID` | No | Separate Formspree form for bookings (falls back to the public ID) |

`AUTH_SECRET` has an insecure development fallback so `next dev` works before
it is configured. Production refuses to start without it.

### Contact form

The contact form posts directly to Formspree from the browser. To enable it:

1. Create a form at https://formspree.io.
2. Copy the ID from the endpoint (`https://formspree.io/f/<id>`).
3. Set `NEXT_PUBLIC_FORMSPREE_ID` locally and on Vercel.

When the ID is unset, submitting opens a pre-filled `mailto:` message instead.
The page always offers a direct email link as a fallback.

### Booking notifications

Booking requests are always stored in Postgres and appear in `/admin/bookings`.
To also receive an email, configure `FORMSPREE_BOOKING_ID` (or reuse
`NEXT_PUBLIC_FORMSPREE_ID`). The booking action posts the request to Formspree
after it is saved; a failed notification never loses the booking.

---

## Database migrations

Migrations live in `db/migrations` and are tracked in `schema_migrations`.
`scripts/migrate.mjs` applies pending files in order, then seeds
`db/seed/projects.json` exactly once.

```bash
npm run db:migrate
```

On Vercel, the `vercel-build` script runs migrations before `next build`, so a
push to `main` keeps the schema up to date. `DATABASE_URL` must be present in
the deployment environment.

Uploaded cover images are stored in the `media` table (5 MB limit, JPEG / PNG /
WebP / AVIF). This keeps them alive across serverless deployments; Vercel's
local filesystem is ephemeral.

---

## Deployment — Vercel

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new.
3. Add the environment variables above under **Settings → Environment
   Variables** (at minimum `DATABASE_URL` and `AUTH_SECRET`).
4. Deploy.

`NEXT_PUBLIC_*` values are inlined at build time, so changing
`NEXT_PUBLIC_FORMSPREE_ID` requires a redeploy.

After the first deploy, open `/setup` once to create the owner account, then
sign in at `/login`.

### Production build (local check)

```bash
npm run build   # must complete with zero errors before pushing
npm start       # serve the production build on :3000
```

---

## License

All rights reserved. Code structure may be reused freely; content belongs to
Jonan Akandwanaho.

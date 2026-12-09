# Jonan Akandwanaho — Portfolio

Personal portfolio for **Jonan Akandwanaho**, Software Engineer.  
Built with Next.js 16, React 19, TypeScript 5, and Tailwind CSS 4.

**Live:** _set `SITE_URL` in your environment after first deploy_  
**GitHub:** https://github.com/RWANGOGA/portifolia-jonan

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Font | Inter (Google Fonts) |
| API | Next.js Route Handlers (`/api/contact`) |
| Deployment | Vercel |

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — metadata, fonts, Nav, Footer
│   ├── page.tsx                # Home — passes data to HomeClient
│   ├── globals.css             # Design tokens (CSS custom properties)
│   ├── about/page.tsx          # About — delegates to AboutClient
│   ├── work/page.tsx           # Work — filterable project grid
│   ├── contact/page.tsx        # Contact form + direct links
│   ├── opengraph-image.tsx     # Generated OG/Twitter share image
│   └── api/contact/route.ts   # POST /api/contact — sends email via Resend
├── components/
│   ├── Nav.tsx                 # Sticky navbar, mobile drawer
│   ├── Footer.tsx              # Footer with year via useEffect
│   ├── HomeClient.tsx          # Hero + featured projects (client)
│   └── AboutClient.tsx         # Full about page with scroll reveals
└── lib/
    └── data.ts                 # All content — edit here to update the site
```

---

## Local development

```bash
# 1. Install dependencies
npm install

# 2. Copy env template
cp .env.example .env.local

# 3. Start dev server
npm run dev
```

Open http://localhost:3000.

---

## Updating content

Everything lives in **`src/lib/data.ts`**. No JSX to touch for copy changes:

| Export | What it controls |
|---|---|
| `meta` | Name, title, bio, tagline, contact details, social links |
| `education` | Education timeline entries |
| `disciplines` | The six discipline cards on the About page |
| `skills` | Skill category cards |
| `projects` | All project cards on the Work page |

---

## Deployment — Vercel (recommended)

### First deploy

1. Push this repo to GitHub (see below).
2. Go to https://vercel.com/new and import the repo.
3. Vercel auto-detects Next.js — no settings to change.
4. Click **Deploy**.

### Environment variables on Vercel

In your Vercel project → **Settings → Environment Variables**, add:

| Variable | Value |
|---|---|
| `SITE_URL` | Canonical site URL, e.g. `https://portifolia-jonan.vercel.app` (used for metadata and OG image URLs) |
| `RESEND_API_KEY` | Your Resend API key (for real email from the contact form) |
| `CONTACT_TO_EMAIL` | The address that receives submissions |
| `CONTACT_FROM_EMAIL` | Optional sender, e.g. `Portfolio <hello@yourdomain.com>`; defaults to Resend's onboarding sender |

`SITE_URL` is optional on Vercel — `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when it is unset.

For the contact form: if both `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, messages are emailed. If neither is set, submissions are logged to the function console instead. If only one is set, the route returns an error rather than silently dropping messages.

### Redeploy after changes

```bash
git add .
git commit -m "your message"
git push
```

Vercel redeploys automatically on every push to `main`.

---

## Push to GitHub

```bash
# Inside the project directory:
git init
git add .
git commit -m "initial commit"

# Create a new repo at github.com/RWANGOGA then:
git remote add origin https://github.com/RWANGOGA/portifolia-jonan.git
git branch -M main
git push -u origin main
```

---

## Production build (local check)

```bash
npm run build   # must complete with zero errors before pushing
npm start       # serve the production build on :3000
```

---

## Contact form — email delivery

The route at `src/app/api/contact/route.ts` already sends email through
[Resend](https://resend.com); `resend` is installed as a dependency.

To enable delivery:

1. Create a Resend account and an API key.
2. Verify a sending domain (or use `onboarding@resend.dev` for testing — it only
   delivers to your own account address).
3. Add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to `.env.local` (and to Vercel).
4. Optionally set `CONTACT_FROM_EMAIL` to an address on your verified domain.

Messages include the sender's address as `Reply-To`, so replies go straight back
to them. With no credentials configured the route logs submissions to the server
console, which is handy for local development.

---

## License

All rights reserved. Code structure may be reused freely; content belongs to Jonan Akandwanaho.

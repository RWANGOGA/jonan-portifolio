# Jonan Akandwanaho — Portfolio

Personal portfolio for **Jonan Akandwanaho**, Software Engineer.  
Built with Next.js 16, React 19, TypeScript 5, and Tailwind CSS 4.

**Live:** _add your Vercel URL here after first deploy_  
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
│   └── api/contact/route.ts   # POST /api/contact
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
| `RESEND_API_KEY` | Your Resend API key (for real email from the contact form) |
| `CONTACT_TO_EMAIL` | The address that receives submissions |

Without these the form still works — submissions are logged to the function console instead of emailed.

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

## Contact form — adding real email

Open `src/app/api/contact/route.ts`. Replace the `console.log` block with:

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "Portfolio <noreply@yourdomain.com>",
  to: process.env.CONTACT_TO_EMAIL!,
  subject: `New message from ${name}`,
  text: `From: ${name} <${email}>\n\n${message}`,
});
```

Then run `npm install resend` and add the env variables.

---

## License

All rights reserved. Code structure may be reused freely; content belongs to Jonan Akandwanaho.

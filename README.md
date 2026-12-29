# Middle East Holidays — Complete Website

The full website for **Middle East Holidays (Mett Tourism LLC)**, Dubai's
destination management company since 1996. Frontend + backend in one
Next.js codebase, ready to deploy on Vercel.

- **Design** (2026-12-29 developer note): restrained professional system —
  Satoshi display + Inter body + JetBrains Mono accents, floating glass
  nav capsule (radius 16px), glass only on header/search/filter/modals,
  interactive tiles (hover translateY(-4px), image scale ≤1.03, subtle
  3D tilt ≤5°), looping hero video (poster on save-data/slow/reduced-
  motion), animated wave footer, CSS scroll-driven reveals. No magnetic
  buttons, cursor followers, neumorphism or neon.
- **Dark theme (default)**: `#0F1215` bg, `#171B20` surface, `#1E242B`
  elevated, accent `#18A44B` (exact green sampled from the logo) restricted
  to primary CTAs, selected states, key icons and focus rings. **Light
  theme**: restrained ivory equivalent. Toggled from the header, persisted
  (stored preference wins over the dark default), no flash on load.
- **Real content only**: every price, package, branch and fact comes from
  mettholidays.ae (verified 2026-12-26). No invented testimonials or stats.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in ADMIN_TOKEN at minimum
npm run dev                  # http://localhost:3000
```

Production check: `npm run build && npm start`

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_TOKEN` | Yes (for /admin) | Secret token for the enquiries inbox. Use a long random string. |
| `DATABASE_URL` | Recommended | Postgres connection string. Without it, enquiries fall back to `data/store.json` in dev / in-memory on serverless — the WhatsApp + email handoff still delivers every lead, but set this in production for durable storage. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Single canonical origin for metadataBase, page canonicals, robots.txt and sitemap.xml. Defaults to `https://middle-east-holidays-website.vercel.app` (the live Vercel host). When the custom domain `mettholidays.ae` goes live, set this to `https://mettholidays.ae` so every indexing signal moves together. |

## Database (optional but recommended)

Any Postgres works — Neon, Supabase, Vercel Postgres, or local Docker:

```bash
docker compose up -d                       # local Postgres on :5432
# DATABASE_URL=postgres://mett:mett@localhost:5432/mett_holidays
npm run db:setup                           # creates tables (app also auto-creates)
```

Schema: `db/schema.sql` (`enquiries`, `newsletter_subscribers`).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Vercel → **Add New Project** → import the repo (framework auto-detected: Next.js).
3. Add environment variables: `ADMIN_TOKEN`, `DATABASE_URL`, and
   `NEXT_PUBLIC_SITE_URL` (leave unset to use the Vercel host default).
4. Deploy. When the custom domain (e.g. `mettholidays.ae`) goes live,
   attach it in Project → Settings → Domains **and** set
   `NEXT_PUBLIC_SITE_URL=https://mettholidays.ae`, then redeploy — canonicals,
   robots.txt and sitemap.xml all follow that one variable.

## Pages

| Route | What it is |
|---|---|
| `/` | Flagship home: cinematic hero (Dubai/Baku/Tbilisi crossfade + glass search), pillars, destination explorer, honest stats, packages, activities, why-us, FAQ, enquiry |
| `/destinations`, `/destinations/[slug]` | Azerbaijan, Dubai, Georgia |
| `/packages`, `/packages/[slug]` | Filterable packages; Baku has the full published itinerary |
| `/activities` | Ain Dubai, Atlantis Aquaventure |
| `/about` | Story since 1996, differentiators |
| `/branches` | All 10 branches with call/email actions |
| `/contact` | Enquiry form (prefill via `?destination=&package=&activity=&date=&travellers=&budget=`) |
| `/admin` | Token-gated enquiries inbox with status workflow |
| `/sitemap.xml`, `/robots.txt`, custom 404 | SEO + polish |

## API (the backend)

| Endpoint | Auth | Purpose |
|---|---|---|
| `GET /api/destinations` | — | Destination catalogue |
| `GET /api/packages?destination=dubai&maxPrice=1200` | — | Packages, filterable |
| `GET /api/activities` | — | Activities |
| `POST /api/enquiries` | — | Submit enquiry (validated, honeypot + rate limit). Returns WhatsApp + mailto handoff links |
| `GET /api/enquiries` | Bearer `ADMIN_TOKEN` | List enquiries |
| `PATCH /api/enquiries/[id]` | Bearer `ADMIN_TOKEN` | Set status: `new` / `contacted` / `closed` |
| `POST /api/newsletter` | — | Newsletter signup |
| `GET /api/health` | — | Health + storage mode |

## Admin inbox

Open `/admin`, paste the `ADMIN_TOKEN`, and manage enquiries
(new → contacted → closed). The token lives only in the tab's
session storage.

## Editing content

All content lives in **`lib/data.ts`** — destinations, packages, activities,
branches, FAQs, contact details. Add an entry there and the pages, API and
sitemap pick it up automatically. Keep facts real: only publish prices and
itineraries the company actually offers.

Images are verified Unsplash URLs (see `docs/IMAGE_URLS.md`); swap in the
company's own photography by replacing the URLs in `lib/data.ts`
(add the host to `images.remotePatterns` in `next.config.ts` if needed).

## Logo note

The logo is embedded as base64 data URIs in `lib/logo.ts` (light + dark
variants, transparent background) so the repo contains **zero binary
dependencies** and renders identically wherever it's pushed. The processed
PNGs are also in `public/` for reference. To update the logo, regenerate
the data URIs from the new artwork and replace the two exports.

## Tech

Next.js (App Router, TypeScript) · Tailwind CSS v4 · Framer Motion ·
Lucide icons · Postgres via `pg` (optional) · Vercel-ready.

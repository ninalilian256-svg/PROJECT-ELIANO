# ELIANO — Corporate Website

Premium multi-page website for **ELIANO**, a software development studio. Built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, React Three Fiber, Framer Motion and PostgreSQL via Drizzle ORM.

## Features

- 13 page types plus detail pages: Home, About, Services (+10 service pages), Solutions, Industries (+9 industry pages), Work (+ project pages), Process, Technology, Insights (+ articles), Contact, FAQ, Careers, and the Privacy, Cookie and Terms pages
- Interactive 3D hero sculpture (Three.js / R3F) with gold metal materials, mouse-driven rotation and scroll response. It falls back to a static version on small screens, when reduced motion is on, or when WebGL is missing
- Dynamic background themes: each section declares `data-bg="dark|light|slate|gold"` and `<ScrollTheme />` smoothly tweens the page colours as you scroll
- GSAP reveals (fade-up, clip, staggered, cards entering from alternating sides), opposite-direction parallax columns, kinetic text bands, scroll-linked process timeline, word-by-word scroll text
- Floating glass navigation that hides on scroll and has active indicators, a full-screen mobile menu, magnetic buttons, custom cursor, a once-per-session loader and page transitions
- Working forms saved to PostgreSQL: project inquiry (with file attachment), newsletter, careers application. Each has zod validation on both client and server, a honeypot field, a minimum time-to-submit check, rate limiting and salted IP hashing
- Cookie consent banner and preferences dialog
- SEO: per-page metadata, Open Graph image, JSON-LD, `sitemap.xml`, `robots.txt` and a custom 404
- Respects `prefers-reduced-motion`; keyboard accessible with a skip link, focus rings and ARIA accordions and tabs

## Getting started

```bash
cp .env.example .env          # then edit values
npm install
npx drizzle-kit push          # creates the tables
npm run dev                   # http://localhost:3000
```

Production:

```bash
npm run build && npm run start
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (local development / self-managed database) |
| `NETLIFY_DB_URL` | Injected automatically on Netlify when Netlify Database is enabled |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for metadata, sitemap and robots |
| `IP_HASH_SALT` | Secret salt for hashing visitor IPs |

## Editing content

All company content lives in `src/content/`:

| File | What it controls |
| --- | --- |
| `site.ts` | Company name, email, phone, location, response-time text, social links (empty `href` shows "Soon"), testimonials (placeholders), team (empty until approved), values |
| `services.ts` | All services and their detail-page content |
| `solutions.ts`, `industries.ts` | Solutions and industry pages |
| `projects.ts` | Portfolio. All entries are **demonstration concepts** (`demo: true`). Only fill `results` with verified outcomes |
| `posts.ts` | Insights articles (file-based CMS) |
| `tech.ts` | Technology stack. Keep only what ELIANO actually uses. `icon` = a `simple-icons` export name |
| `process.ts`, `faq.ts`, `careers.ts` | Process stages, FAQ, careers. `openings` is empty, so the page shows an open-application invitation |

Legal pages (`src/app/privacy`, `cookies`, `terms`) are **draft templates** and show a "not legally reviewed" notice. Pass `reviewed` to `<LegalPage>` only after legal approval.

## Brand assets

- **Logo:** The maze monogram is vectorized in `src/components/brand/Logo.tsx` (used everywhere, including `public/icon.svg` and `src/app/opengraph-image.tsx`). To swap in final artwork, replace the SVG paths in `LogoIcon`.
- **Display font:** Put `eliano-bold.woff2` in `public/fonts/` and it loads automatically (`@font-face "ELIANO"` in `globals.css`). Until then, Sora ExtraBold is used. Inter is used for body text.
- **Colours** live in the `@theme` block of `src/app/globals.css` and in the `MODES` map in `src/components/motion/ScrollTheme.tsx`.

### Colour system & display modes

The site ships with a **light mode** (default) and a **dark mode**, switchable via the toggle in the navigation (persisted in `localStorage`, defaults to the OS preference, set pre-paint by an inline script).

Each section declares one of four semantic variants via `data-bg`, and each mode maps those variants to its own palette:

| Variant | Light mode | Dark mode |
| --- | --- | --- |
| `paper` (default) | Cream `#F6F8EE` / forest text / olive accent | Near-black forest `#0A1407` / cream text / lime accent |
| `sky` (supporting) | Sky tint `#DFEEF4` | Deep petrol `#0C2126` |
| `inverse` | Deep forest `#122906` (both modes — keeps the 3D hero premium) | Deep forest `#122906` |
| `accent` (CTA) | Lime `#B8D94A` | Lime `#B8D94A` |

Palette tokens: forest `#122906`, pine `#0A1407`, lime `#B8D94A`, olive `#4E6B15`, fern `#6E9322`, sage `#5A7050`, cream `#F6F8EE`, sky `#A8D8EA`.

## Viewing submissions

```bash
psql "$DATABASE_URL" -c "select id, full_name, email, project_type, created_at from contact_inquiries order by id desc;"
```

To get email notifications, add a provider such as Resend or Postmark in `src/app/api/contact/route.ts` after the insert.

## Deployment

### Netlify

The project is pre-wired for Netlify:

- Next.js 16 is detected automatically and built with Netlify's OpenNext adapter (no plugin configuration needed).
- Netlify Database is used automatically because `@netlify/database` is a dependency. The app reads `NETLIFY_DB_URL` in production and falls back to `DATABASE_URL` for local development.
- Schema migrations live in `netlify/database/migrations` and are applied by Netlify during each deploy. After changing `src/db/schema.ts`, run `npm run db:generate` and commit the generated SQL file.
- Uploads are capped at 4 MB so multipart requests stay under the 4.5 MB Netlify Functions request limit.

Steps:

1. Connect the repository in Netlify (or deploy from the CLI: `netlify deploy --build --prod`).
2. Set environment variables in Netlify: `NEXT_PUBLIC_SITE_URL`, `IP_HASH_SALT` (a fresh random secret) and optionally `NETLIFY_NEXT_SKEW_PROTECTION=true`.
3. Deploy and check `/api/health`.

### Other Node.js hosts

1. Provision PostgreSQL and set `DATABASE_URL`, `NEXT_PUBLIC_SITE_URL` and `IP_HASH_SALT`.
2. Run `npm run db:push` against the production database.
3. Deploy to any Node.js host (Render, Fly.io, VPS, Docker). `/api/health` can be used as the health check.

Notes for production:

- The rate limiter is in-memory per server instance. For multi-instance deployments (including serverless), swap it for a Redis-backed limiter.
- Attachments and CVs are stored in the database as `bytea`. Keep an eye on database size and move files to object storage if volume grows.

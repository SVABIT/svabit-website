# SVABIT — Marketing Website

Production-ready, responsive, multi-page B2B SaaS marketing website for **SVABIT** and its upcoming AI-powered digital marketing automation platform.

Built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS v4**, **Motion for React**, **Lucide React**, **Recharts**, and **Zod**.

---

## Features

- **Three Interchangeable Brand Themes × Two Appearance Modes (6 configurations)**
  - `carbon` (**Carbon & Acid Lime** — Default, Dark mode)
  - `espresso` (**Espresso & Champagne Gold**)
  - `ocean` (**Deep Ocean & Arctic Blue**)
  - Independent Brand Theme selector and Dark/Light appearance toggle.
  - Persisted via `localStorage` with a synchronous inline bootstrap script in `src/app/layout.tsx` to prevent theme flash on load.
- **Complete Multi-Page Architecture**
  - `/` (Home), `/platform`, `/platform/paid-advertising`, `/platform/automation`, `/platform/analytics`, `/solutions/agencies`, `/about`, `/resources`, `/early-access`, `/contact`, `/privacy`, `/terms`.
- **Interactive Concept Visualizations**
  - Original animated hero operational architecture diagram (`HeroOpsDiagram`).
  - Interactive 5-stage marketing workflow (`Connect → Understand → Plan → Act → Learn`) with optional auto-cycle respecting `prefers-reduced-motion`.
  - High-fidelity interactive concept dashboard (`DashboardPreview`) with synthetic data, client switcher, date-range switcher, 7 tabs, Recharts charts, expandable AI recommendations, and simulated Approve/Dismiss actions logged in real time.
- **Honest Lead Capture Backend**
  - Next.js Route Handlers at `/api/early-access` and `/api/contact`.
  - Frontend + server-side Zod validation, honeypot spam protection, basic in-memory rate limiting, and duplicate detection.
  - Configurable local repository (`LEAD_STORAGE_MODE=file` writes JSON records under `data/leads/`, or `memory`). Never fakes success when storage fails.
- **SEO & Accessibility**
  - Metadata, Open Graph tags, `sitemap.ts`, `robots.ts`, Organization JSON-LD, semantic headings, keyboard-accessible dropdowns/accordions/tabs, focus rings, and reduced-motion support.

---

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

### Scripts

- `npm run dev` — Start development server with Turbopack.
- `npm run typecheck` — Run TypeScript strict type checking (`tsc --noEmit`).
- `npm run lint` — Run ESLint checks.
- `npm run build` — Create production build.
- `npm run start` — Serve production build.

---

## Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL used for Open Graph, sitemap, and robots.
- `LEAD_STORAGE_MODE` — `file` (default local JSON under `data/leads/`) or `memory`.
- `DATABASE_URL` — Reserved for future PostgreSQL repository adapter.
- `RATE_LIMIT_MAX_REQUESTS` / `RATE_LIMIT_WINDOW_MS` — Basic submission rate limiting.

---

## Permanently Removing Unused Brand Themes

After the four founders select a final brand identity, removing an unused theme requires no component rewrites:

1. Open `src/config/themes.ts`:
   - Remove the unused theme entry from `BRAND_THEMES`.
   - Remove its id from the `BrandThemeId` union type.
   - Update `DEFAULT_THEME` if needed.
2. Delete the unused stylesheet under `src/styles/themes/<theme-id>.css` and remove its `@import` from `src/styles/globals.css`.
3. Optionally hide `ThemeSelector` in `src/components/layout/Navbar.tsx` and `MobileNavigation.tsx` while keeping `AppearanceToggle` active so users retain Dark/Light switching.

---

## Centralized Branding & Pending Decisions

- **Temporary Product Name**: Edit `src/config/product.ts` (`PRODUCT_CONFIG.name` / `shortName`).
- **Company Info & Social Links**: Edit `src/config/site.ts`.
- **Founders List**: Edit `src/config/founders.ts` (no roles like CEO/CTO are assigned yet).
- **Legal Policies**: `/privacy` and `/terms` reflect current local site behavior and should be reviewed by counsel before commercial launch.
- **Production Lead Storage & Email**: Implement a PostgreSQL `LeadRepository` adapter in `src/lib/repositories/lead-repository.ts` and plug in a transactional email provider when approved.

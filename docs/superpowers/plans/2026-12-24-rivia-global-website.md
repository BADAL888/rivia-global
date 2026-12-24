# Rivia Global Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete, responsive six-page international B2B Makhana export website for Rivia Global, featuring a WebGL slow-air lotus breeze hero, GSAP ScrollTrigger storytelling, centralized zero-fabrication data, and a Cloudflare Pages Function (`Resend`) buyer enquiry API.

**Architecture:** A single-repo Vite + React + TypeScript + Tailwind CSS SPA deployed to Cloudflare Pages alongside a native Cloudflare Pages Function (`functions/api/enquiry.ts`) that shares strict validation logic (`src/lib/enquiryValidation.ts`) with the Contact page. All business metadata, product grades (`6 Suta`, `7 Suta`, `8 Suta`), quality stages, and export processes live in centralized `src/data/` modules to guarantee consistency and zero fabricated claims.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, GSAP (`ScrollTrigger`), React Router v7, Lucide React, Vitest, Cloudflare Pages Functions, Resend REST API.

**Spec:** `docs/superpowers/specs/2026-12-24-rivia-global-design.md`

## Global Constraints

- Color palette: Forest Green `#183B32`, Warm Ivory `#F4EFE5`, Muted Gold `#C4A779`, Charcoal `#292A27`, White `#FFFFFF`; flat surfaces only, full-perimeter borders on structured cards.
- Typography: `Cormorant Garamond` serif for display headings; `Plus Jakarta Sans` for body/UI; `Geist Mono` sparingly for grade codes and structured labels. No Inter, Roboto, Arial, Open Sans, or Helvetica. No italic fonts.
- Copy integrity: `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, no hyphens inside running copy or labels.
- Strict non-fabrication: zero invented dimensions, grade tolerances, MOQs, guaranteed supply, years of experience, capacity, export routes/destinations, certifications (FSSAI, ISO, HACCP, Organic), fake testimonials, or client logos.
- Motion accessibility: every GSAP/ScrollTrigger and WebGL breeze animation respects `prefers-reduced-motion: reduce`.
- Honest enquiry API: `/api/enquiry` validates all 10 fields server-side, blocks spam via honeypot + submission timing, and returns explicit `503` if `RESEND_API_KEY` is unconfigured—never faking email delivery.

## Review Focus

- WebGL context loss or unsupported GPU on mobile/headless browsers must fall back cleanly to the static `<img src="/images/hero-lotus.jpg">` without layout collapse or console errors.
- Header navigation drawer (`Escape` close, focus return to toggle button, background body scroll lock, route-change auto-close) must never leave scroll locked after navigating via a drawer link.
- Pre-filled product grade query string (`/contact?grade=7-suta`) must populate the `Preferred Product Grade` select cleanly and reject arbitrary query values back to default.
- Cloudflare Worker `/api/enquiry` HTML email builder must HTML-escape all 10 user inputs so `<script>` or HTML injection in company/message fields cannot corrupt emails.
- Bot/spam submissions (non-empty honeypot, malformed JSON, oversized fields, or missing Resend env secret) must return deterministic `400`/`503` JSON responses with clear user-facing errors.

---

## File Structure

- `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `wrangler.toml`, `.env.example`, `index.html`, `src/index.css` — Project scaffold, fonts, Tailwind tokens, Cloudflare config.
- `public/images/*` — User-uploaded `hero-lotus.jpg` + cohesive bespoke generated product/sourcing/quality/export imagery; `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`.
- `src/data/site.ts` — Centralized brand config (`Rivia Global`, `exports@riviaglobal.com`, `Bihar, India`, configurable WhatsApp/social URLs, private-label toggle/note, nav items).
- `src/data/products.ts` — General *Euryale ferox* specs, `6 Suta`, `7 Suta`, `8 Suta` grade objects, and qualitative comparison matrix.
- `src/data/pages.ts` — Copy & structured blocks for Home, About Us, Quality Assurance, and Export & Global Markets.
- `src/lib/enquiryValidation.ts` — Shared validation, sanitization, and grade normalization for the 10-field enquiry form & Worker.
- `src/lib/seo.ts` — Per-route document title, meta description, canonical, Open Graph, and JSON-LD updater.
- `src/lib/gsap.ts` — GSAP + `ScrollTrigger` registration, reduced-motion check, and reusable reveal/parallax helpers.
- `functions/api/enquiry.ts` — Cloudflare Pages Function (`onRequestPost`) calling Resend REST API with server-side validation, spam checks, and HTML escaping.
- `src/components/HeroBreezeVisual.tsx` — WebGL spatial+color-weighted slow-air lotus breeze canvas with `<img>` fallback.
- `src/components/ScrollTextReveal.tsx` — Word-by-word scroll-scrubbed reveal with `sr-only` accessible text.
- `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/Layout.tsx`, `src/components/PageHero.tsx`, `src/components/CtaBanner.tsx`.
- `src/pages/HomePage.tsx`, `AboutPage.tsx`, `ProductsPage.tsx`, `QualityPage.tsx`, `MarketsPage.tsx`, `ContactPage.tsx`, `PrivacyPage.tsx`, `NotFoundPage.tsx`, `src/App.tsx`, `src/main.tsx`.
- `tests/enquiryValidation.test.ts`, `tests/enquiryWorker.test.ts`, `tests/routesAndData.test.ts`.

---

### Task 1: Project Scaffold, Config & Design Tokens

**Files:**
- Create: `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `wrangler.toml`, `.env.example`
- Create: `index.html`, `src/index.css`, `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`

- [ ] **Step 1: Initialize repository and install dependencies**

Run in `/Users/badalkumar/.gemini/antigravity/scratch/rivia-global`:
```bash
git init && npm init -y
npm install react react-dom react-router-dom gsap lucide-react
npm install -D typescript @types/react @types/react-dom vite @vitejs/plugin-react @tailwindcss/vite tailwindcss vitest @cloudflare/workers-types jsdom
```

- [ ] **Step 2: Configure TypeScript, Vite, Vitest, and Cloudflare Pages (`wrangler.toml`, `.env.example`)**

Create `tsconfig.json` (strict mode, `ES2022`, `react-jsx`, covering `src` and `functions`), `vite.config.ts` (`@tailwindcss/vite` + `@vitejs/plugin-react`), `vitest.config.ts` (node/jsdom environments), `wrangler.toml` (`name = "rivia-global"`, `pages_build_output_dir = "dist"`), and `.env.example` (`RESEND_API_KEY=`, `ENQUIRY_TO_EMAIL=exports@riviaglobal.com`, `ENQUIRY_FROM_EMAIL=Rivia Global <noreply@riviaglobal.com>`).

- [ ] **Step 3: Create `index.html`, `src/index.css`, and static SEO files**

- `index.html`: Load `Cormorant Garamond`, `Plus Jakarta Sans`, and `Geist Mono`, set base title/description, link `/favicon.svg`.
- `src/index.css`: Define `@theme` tokens (`--color-forest: #183B32`, `--color-ivory: #F4EFE5`, `--color-gold: #C4A779`, `--color-charcoal: #292A27`, `--color-white: #FFFFFF`), font families, `text-wrap: balance` / `text-wrap: pretty`, focus-visible outlines, and reduced-motion media rules.
- `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml` listing all 6 core routes + `/privacy`.

- [ ] **Step 4: Verify TypeScript & empty Vite config build**

Run: `npx tsc --noEmit` (with a minimal placeholder `src/main.tsx` if needed, removed/replaced in Task 6). Expected: exits `0`.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json tsconfig.json vite.config.ts vitest.config.ts wrangler.toml .env.example index.html src/index.css public/
git commit -m "chore: scaffold React Vite Tailwind Cloudflare project and design tokens"
```

---

### Task 2: Centralized Data, SEO & Shared Enquiry Validation (TDD)

**Files:**
- Create: `src/data/site.ts`, `src/data/products.ts`, `src/data/pages.ts`, `src/lib/seo.ts`, `src/lib/enquiryValidation.ts`
- Test: `tests/enquiryValidation.test.ts`, `tests/routesAndData.test.ts`

**Interfaces:**
- `site.ts` exports `SITE_CONFIG` (`brandName`, `tagline`, `email`, `origin`, `whatsapp`, `socialLinks`, `privateLabeling`, `navItems`).
- `products.ts` exports `GENERAL_PRODUCT_INFO`, `MAKHANA_GRADES` (`6-suta`, `7-suta`, `8-suta`), `GRADE_COMPARISON_ROWS`, and `normalizeGradeParam(value: string | null): ProductGradeOption`.
- `enquiryValidation.ts` exports `EnquiryPayload`, `ValidationResult`, `validateEnquiry(input: unknown): ValidationResult`, and `escapeHtml(value: string): string`.
- `seo.ts` exports `PageSeoMeta`, `applyPageSeo(meta: PageSeoMeta): void`.

- [ ] **Step 1: Write failing tests for enquiry validation, XSS escaping, and non-fabrication invariants**

```ts
// tests/enquiryValidation.test.ts
describe('validateEnquiry', () => {
  it('accepts a valid 10-field B2B enquiry', () => { ... });
  it('rejects missing required fields and invalid email format', () => { ... });
  it('rejects honeypot-filled or impossibly fast bot submissions', () => { ... });
  it('accepts optional destinationPort as empty string', () => { ... });
  it('escapes HTML special characters in escapeHtml', () => { ... });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/enquiryValidation.test.ts`
Expected: FAIL because modules do not exist yet.

- [ ] **Step 3: Implement `src/lib/enquiryValidation.ts`, `src/data/site.ts`, `src/data/products.ts`, `src/data/pages.ts`, and `src/lib/seo.ts`**

- Enforce zero-fabrication rules in all copy strings (no FSSAI/ISO/HACCP/Organic claims, no invented tolerances/MOQs/years/destinations).
- Implement `validateEnquiry` checking all 9 required fields + optional `destinationPort`, email regex, max length caps, `website` honeypot field, and `submittedAfterMs >= 1200` anti-spam guard when provided.

- [ ] **Step 4: Run Vitest to verify tests pass**

Run: `npx vitest run tests/enquiryValidation.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/ src/lib/enquiryValidation.ts src/lib/seo.ts tests/enquiryValidation.test.ts
git commit -m "feat: add centralized Rivia Global data, SEO helper, and enquiry validation"
```

---

### Task 3: Cloudflare Pages Function Enquiry Backend (TDD)

**Files:**
- Create: `functions/api/enquiry.ts`
- Test: `tests/enquiryWorker.test.ts`

**Interfaces:**
- `Env`: `{ RESEND_API_KEY?: string; ENQUIRY_TO_EMAIL?: string; ENQUIRY_FROM_EMAIL?: string; TURNSTILE_SECRET_KEY?: string }`
- Exports `buildEnquiryEmailHtml(data: EnquiryPayload): string` and `onRequestPost(context: { request: Request; env: Env }): Promise<Response>`.

- [ ] **Step 1: Write failing tests for Cloudflare Worker handler**

Cover:
1. Invalid JSON body -> `400`.
2. Missing required fields / honeypot triggered -> `400`.
3. Valid payload when `RESEND_API_KEY` is missing -> `503` with explicit configuration message (never returns `200`).
4. Valid payload with `RESEND_API_KEY` -> posts to `https://api.resend.com/emails` with `Authorization: Bearer ...`, HTML-escaped body, `reply_to` set to buyer email, returns `200`.
5. Upstream Resend non-2xx response -> `502`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run tests/enquiryWorker.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement `functions/api/enquiry.ts`**

Use standard Web `Request` / `Response` and `fetch` (zero Node-only APIs so it runs natively on Cloudflare Workers/Pages).

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run tests/enquiryWorker.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add functions/api/enquiry.ts tests/enquiryWorker.test.ts
git commit -m "feat: add Cloudflare Pages Function enquiry endpoint with Resend integration"
```

---

### Task 4: Visual Assets & Motion Primitives (WebGL Hero Breeze + GSAP Helpers)

**Files:**
- Create: `public/images/hero-lotus.jpg` (copied from uploaded image), `public/images/makhana-6-suta.png`, `public/images/makhana-7-suta.png`, `public/images/makhana-8-suta.png`, `public/images/bihar-sourcing.png`, `public/images/quality-inspection.png`, `public/images/export-packaging.png`
- Create: `src/lib/gsap.ts`, `src/components/HeroBreezeVisual.tsx`, `src/components/ScrollTextReveal.tsx`

**Interfaces:**
- `HeroBreezeVisual`: `({ src, alt, className }: { src: string; alt: string; className?: string }) => JSX.Element`
- `ScrollTextReveal`: `({ text, className }: { text: string; className?: string }) => JSX.Element`
- `src/lib/gsap.ts`: exports `prefersReducedMotion(): boolean`, `useGsapReveal(scopeRef: RefObject<HTMLElement | null>): void`.

- [ ] **Step 1: Copy uploaded hero photo and generate cohesive supporting Makhana & Bihar assets**

Copy `.user_uploaded/media_1798107767126_928c3221.jpg` to `public/images/hero-lotus.jpg`. Generate 6 cohesive editorial images via `generate_image` and copy them into `public/images/`.

- [ ] **Step 2: Implement `src/lib/gsap.ts` and `ScrollTextReveal.tsx`**

Register `ScrollTrigger`, guard all animations with `prefersReducedMotion()`, include screen-reader accessible text (`sr-only` + `aria-hidden="true"` visual spans) for word-by-word scroll-scrubbed reveals.

- [ ] **Step 3: Implement `HeroBreezeVisual.tsx` WebGL breeze shader**

Render `hero-lotus.jpg` in a responsive WebGL canvas (with static `<img>` base/fallback, DPR scaling, `webglcontextlost` fallback, and `prefersReducedMotion()` check) applying multi-harmonic slow breeze displacement weighted to the right-side lotus blooms/foliage while keeping the left warm-ivory typography region and terracotta frame steady.

- [ ] **Step 4: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add public/images/ src/lib/gsap.ts src/components/HeroBreezeVisual.tsx src/components/ScrollTextReveal.tsx
git commit -m "feat: add hero lotus breeze WebGL animation, GSAP helpers, and visual assets"
```

---

### Task 5: Persistent Shell & Shared UI Components

**Files:**
- Create: `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/Layout.tsx`, `src/components/PageHero.tsx`, `src/components/CtaBanner.tsx`

- [ ] **Step 1: Implement `Header.tsx`**

Rivia Global wordmark/lotus-seed monogram on left; `Request a Quote` button + 3-line GSAP-animated hamburger button on right (desktop & mobile). Full-height navigation drawer with staggered links, active-route styling, `Escape` close, focus return, and body scroll lock cleaned up on unmount/route change.

- [ ] **Step 2: Implement `Footer.tsx`, `Layout.tsx`, `PageHero.tsx`, and `CtaBanner.tsx`**

4-column footer matching Section 10 of the spec, skip-to-content link in `Layout.tsx`, reusable editorial `PageHero`, and conversion `CtaBanner`.

- [ ] **Step 3: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add src/components/Header.tsx src/components/Footer.tsx src/components/Layout.tsx src/components/PageHero.tsx src/components/CtaBanner.tsx
git commit -m "feat: add sticky hamburger header, 4-column footer, and shared layout components"
```

---

### Task 6: Six Dedicated Pages, Routing, Tests & End-to-End Verification

**Files:**
- Create: `src/pages/HomePage.tsx`, `src/pages/AboutPage.tsx`, `src/pages/ProductsPage.tsx`, `src/pages/QualityPage.tsx`, `src/pages/MarketsPage.tsx`, `src/pages/ContactPage.tsx`, `src/pages/PrivacyPage.tsx`, `src/pages/NotFoundPage.tsx`
- Create: `src/App.tsx`, `src/main.tsx`
- Create: `tests/routesAndData.test.ts`

- [ ] **Step 1: Build all 6 core pages + Privacy + 404 + `App.tsx` router**

Ensure every section listed in the spec for Pages 01–06 is implemented using `src/data/*`, GSAP `ScrollTrigger` reveals, and responsive grids. Wire `ContactPage.tsx` to `validateEnquiry`, `POST /api/enquiry`, pre-selected `?grade=` query param, loading state, success banner, and inline error feedback.

- [ ] **Step 2: Write `tests/routesAndData.test.ts`**

Verify all 6 routes + `/privacy`, grade normalization (`normalizeGradeParam`), zero banned certification/fake-claim terms in `src/data/*`, and `sitemap.xml` route coverage.

- [ ] **Step 3: Run full verification suite (`tsc`, `vitest`, `vite build`)**

Run:
```bash
npx tsc --noEmit && npx vitest run && npm run build
```
Expected: All type checks, unit/integration tests, and production bundle succeed with 0 errors.

- [ ] **Step 4: Run live browser verification across desktop (`1280px`) and mobile (`390px`)**

Start Vite preview (`npm run preview`) and verify via headless browser / automated DOM check: all 6 pages render, zero console errors, zero broken images, hamburger drawer opens/closes on click & `Escape`, form client validation & error/loading states work, and `overflow-x` does not overflow at `390px`.

- [ ] **Step 5: Commit**

```bash
git add src/ tests/
git commit -m "feat: complete 6-page Rivia Global website and verification suite"
```

---

## Plan Self-Review
- **Spec coverage:** All 6 pages, exact hero copy/CTAs, 3 Makhana grades + comparison, step-by-step QA, export process, 10-field quote form, Cloudflare Pages Function + Resend, SEO/sitemap/robots, and non-fabrication rules are mapped to Tasks 1–6.
- **Type & interface consistency:** `validateEnquiry`, `EnquiryPayload`, `normalizeGradeParam`, `SITE_CONFIG`, `MAKHANA_GRADES`, and `applyPageSeo` match across Tasks 2, 3, 5, and 6.
- **Review Focus coverage:** WebGL fallback (Task 4), drawer scroll lock (Task 5), `?grade=` sanitization (Task 2/6), HTML email escaping (Task 2/3), and missing-key `503` / spam `400` handling (Task 3) all have explicit implementation and test coverage.

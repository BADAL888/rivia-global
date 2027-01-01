# Rivia Global — Design Specification

## 1. Intent & Positioning
Build a production-oriented, six-page international B2B export website for **Rivia Global** (`"Nature's Finest. Crafted for the World."`), an Indian Makhana (*Euryale ferox*) export business rooted in Bihar, India, targeting international importers, food distributors, wholesale buyers, retail food brands, snack manufacturers, and food processing companies.

- **Creative Direction:** Combine **Crusoe AI's** enterprise visual storytelling, alternating dark/ivory editorial cadence, GSAP + `ScrollTrigger` motion craft, and 3-line animated hamburger navigation with **Sree Eco Crafts's** clear multi-page business architecture.
- **Engineering Discipline (Ponytail + GRAVITAS):** Lean, modular React + TypeScript components; centralized business configuration; native browser/WebGL primitives without bloated dependencies; full validation, accessibility, SEO, and automated verification.

---

## 2. Approaches Considered & Selected Architecture
1. **Selected — Unified Cloudflare Pages + Pages Functions (`functions/api/enquiry.ts`):**
   - React + Vite + TypeScript + Tailwind CSS + GSAP (`ScrollTrigger`) + React Router + Lucide Icons, paired with a native Cloudflare Pages Function in the same repository for `/api/enquiry`.
   - *Why:* Single GitHub-to-Cloudflare Pages deployment, zero cross-origin setup, same-origin API calls, and native Cloudflare Worker runtime (`Request` / `Response`, `env.RESEND_API_KEY`).
2. **Alternative — Separate Vite SPA + Standalone Cloudflare Worker:**
   - Adds a second deployment pipeline and CORS configuration for no functional gain.
3. **Alternative — Full-Stack SSR Framework:**
   - Unnecessary server complexity for six marketing/catalogue pages plus one enquiry API endpoint.

---

## 3. Strict Integrity & Non-Fabrication Constraints
- **Zero invented claims:** No fabricated years of operation, founding dates, production capacity, dimensions, grade tolerances, MOQs, guaranteed supply, shipping routes, export destinations, logistics partners, testimonials, client logos, or unverified certifications (FSSAI, ISO, HACCP, Organic).
- **Centralized configuration:** All brand details, configurable placeholders (WhatsApp, social links, private-label availability note), product grades, quality steps, and export copy live in `src/data/` so updates happen in one place.
- **Honest enquiry backend:** `SEND ENQUIRY` posts to `/api/enquiry` (Cloudflare Worker/Pages Function + Resend). If Resend credentials are not configured in the environment, the server returns an explicit `503` configuration notice—never a fake success message.

---

## 4. Visual System, Typography & Hero Animation

### Color Tokens
| Token | Hex | Role |
|---|---|---|
| Forest Green | `#183B32` | Primary brand dark surface, accents, active states |
| Warm Ivory | `#F4EFE5` | Primary editorial light surface, hero canvas |
| Muted Gold | `#C4A779` | Subtle highlights, dividers, focus/accent cues |
| Charcoal | `#292A27` | High-contrast body text, dark editorial sections |
| White | `#FFFFFF` | Clean contrast cards, dark-section foreground text |

- Flat surfaces only (no muddy gradients). Full-perimeter `1px` borders on structured cards or borderless editorial blocks.

### Typography
- **Display Headings:** `Cormorant Garamond` (editorial serif, weights 500/600, no italics).
- **Body & UI:** `Plus Jakarta Sans` or `Geist` (clean modern sans-serif).
- **Spec Labels / Eyebrows:** `Geist Mono` sparingly for structured grade codes and tabular metadata.
- **Copy Discipline:** `text-wrap: balance` on headings, `text-wrap: pretty` on body text, no hyphens inside running copy or labels.

### Uploaded Hero Photo & Slow-Air Breeze Animation
- **Asset:** Uploaded lotus botanical photograph copied to `public/images/hero-lotus.jpg`.
- **Animation Component (`src/components/HeroBreezeVisual.tsx`):**
  - Renders the hero image inside a responsive WebGL `<canvas>` (with crisp `<img>` fallback and static image under `prefers-reduced-motion: reduce`).
  - **Spatial & Color-Weighted Breeze Shader:** Keeps the left warm-ivory typography zone (`x < 0.48`) completely stationary and anchors the bottom stems (`y -> 1.0`), while gently displacing the right-side lotus blooms, buds, and foliage (`sin` + layered harmonic wave) so the flower petals and leaves sway slowly as if moved by a calm breeze while the terracotta square backdrop remains steady.
  - **Overlay & Scrim:** Left-aligned editorial typography (`"Rooted in India. Reaching the World."`, `"Premium Indian Makhana, sourced with care and prepared for global markets."`, and dual CTAs: `Explore Our Products` + `Request a Quote`) sits cleanly over the warm ivory left region with high contrast across mobile, tablet, and desktop.

---

## 5. Persistent Shell: Header & Footer

### Header (`src/components/Header.tsx`)
- Sticky minimal bar across all six pages: **Rivia Global** wordmark/mark on the left; **`Request a Quote`** CTA + **three-line GSAP-animated hamburger button** on the right (desktop and mobile).
- Clicking the hamburger smoothly morphs the 3 bars into an `X` and opens a full-height navigation drawer listing all 6 routes (`Home`, `About Us`, `Our Products`, `Quality Assurance`, `Export & Global Markets`, `Contact Us`) with staggered GSAP entrance, active-route indicator, `Escape` key close, keyboard focus management, and body scroll lock.

### Footer (`src/components/Footer.tsx`)
- 4-column enterprise footer:
  1. Rivia Global logo & concise company introduction (`Nature's Finest. Crafted for the World.`).
  2. Quick Links (`Home`, `About`, `Products`, `Quality`, `Exports`, `Contact`).
  3. Our Products (`6 Suta`, `7 Suta`, `8 Suta`).
  4. Contact (`exports@riviaglobal.com`, `Bihar, India`, configurable WhatsApp & social links: Instagram, Facebook, LinkedIn), copyright, and `/privacy` policy page/link.

---

## 6. Six-Page Architecture

1. **Page 01 — Home (`/`):**
   - Header → Hero (`hero-lotus.jpg` breeze canvas, headline, supporting text, 2 CTAs) → Company introduction → Featured product grades (`6 Suta`, `7 Suta`, `8 Suta`) → Why Choose Rivia Global → Bihar sourcing & heritage story (with Crusoe-inspired word-by-word scroll-scrubbed reveal) → Quality assurance highlights → Export capabilities preview → Buyer enquiry CTA → Footer.
2. **Page 02 — About Us (`/about`):**
   - Hero → Our Story → Grandfather's Legacy (respectful, non-fabricated) → Our Roots in Bihar → Business Philosophy → Mission & Vision → Our Commitment to Buyers → Closing CTA.
3. **Page 03 — Our Products (`/products`):**
   - Products Hero → General specification block (*Euryale ferox*, Bihar origin, natural white to off-white, whole popped kernels, buyer-specified packaging, supply subject to availability) → Dedicated showcase cards for **Product 01: 6 Suta Makhana**, **Product 02: 7 Suta Makhana**, **Product 03: 8 Suta Makhana** (photo, description, grade info, characteristics, packaging availability, `Request a Quote` button pre-selecting that grade) → Grade comparison table (qualitative grade positioning without invented tolerances/MOQs).
4. **Page 04 — Quality Assurance (`/quality`):**
   - Quality Hero → Visual step-by-step interactive quality protocol: (1) Quality-focused sourcing & selection, (2) Processing & hygienic handling, (3) Moisture & product quality monitoring, (4) Packaging standards, (5) Product consistency, (6) Documentation & buyer coordination → Quality commitment CTA. Zero unverified certification badges.
5. **Page 05 — Export & Global Markets (`/markets`):**
   - Export Hero → International buyer introduction → Export product grades summary → Bulk supply capabilities → Packaging options → Private labelling (explicitly gated/configurable as subject to buyer confirmation) → Buyer-specific specifications → Export documentation & coordination → Global market aspirations → Request a Quote CTA.
6. **Page 06 — Contact Us / Get a Quote (`/contact`):**
   - Direct contact panel (`Rivia Global`, `exports@riviaglobal.com`, `Bihar, India`, configurable WhatsApp placeholder) + 10-field enquiry form (`Full Name`, `Company Name`, `Business Email`, `Phone / WhatsApp`, `Country`, `Destination Port (optional)`, `Preferred Product Grade: 6/7/8 Suta`, `Required Quantity`, `Packaging Requirements`, `Additional Message`) + honeypot/time-check anti-spam + `SEND ENQUIRY` button with inline validation, loading state, success confirmation, and error handling.

---

## 7. Bespoke Visual Assets (`generate_image`)
Generate cohesive, editorial agricultural and product photographs stored in `public/images/` (matching warm ivory & forest green tones; no copyrighted third-party imagery):
- `makhana-6-suta.png`, `makhana-7-suta.png`, `makhana-8-suta.png`
- `bihar-sourcing.png` (traditional lotus pond harvest in Bihar)
- `quality-inspection.png` (hygienic sorting & quality check)
- `export-packaging.png` (clean B2B bulk/export packaging & cargo readiness)

---

## 8. SEO, Motion & Verification Plan
- **SEO:** Per-route `<title>`, meta description, canonical URL, Open Graph tags, `Organization` & `Product` JSON-LD, `public/sitemap.xml`, `public/robots.txt`, descriptive alt text, lazy-loaded offscreen images.
- **Motion:** GSAP + `ScrollTrigger` for smooth section reveals, staggered headings, image reveals, parallax accents, and hamburger drawer; respects `prefers-reduced-motion`.
- **Verification:**
  - `npx tsc --noEmit` & `npm run build`
  - Unit & integration tests (Vitest) covering `/api/enquiry` validation, honeypot/spam rejection, Resend payload construction, and missing-key error handling.
  - Headless browser verification across all 6 routes + `/privacy` + 404 at desktop (`1280px`) and mobile (`390px`): navigation links, Escape key & drawer scroll lock, form validation & states, image loading, SEO metadata, and zero console errors.

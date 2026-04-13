# RevvUp Auto Landing Redesign

**Branch:** `revvup-auto-landing-redesign`
**Description:** Redesign existing landing page sections for a clean, consistent, real RevvUp Auto business site (CTA-only).

## Goal

Refresh the current single-page landing experience (Nav, Hero, Services, Testimonials, Contact, Footer) to feel production-ready: consistent spacing/typography, better mobile navigation, clearer calls-to-action, and accurate business info.

## Constraints

- Scope is **only** the `revvup-auto/` app.
- Keep it a **single page** with the existing sections (no new pages).
- **CTA-only** (no contact form).
- Use existing stack and conventions: Tailwind + Framer Motion + lucide-react, config-driven content in `app/config/*`.

## Implementation Steps

### Step 1: Update business identity + content configuration

**Files:**

- `revvup-auto/app/config/business.ts`
- `revvup-auto/app/components/NavBar.tsx`
- `revvup-auto/app/components/ContactSection.tsx`
- `revvup-auto/app/components/FooterSection.tsx`

**What:**

- Update the business constants to the confirmed real-world details:
  - Brand: `RevvUp Auto`
  - Phone: `+601110880307`
  - Address: `87, Jalan SS 25/32, Taman Mayang, 47301 Petaling Jaya, Selangor`
- Set the canonical maps link for directions:
  - Google Maps: `https://www.google.com/maps/place/RevvUp+Auto+Sdn+Bhd/@3.1152133,101.5978254,15z/data=!4m17!1m10!3m9!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!2sRevvUp+Auto+Sdn+Bhd!8m2!3d3.1151538!4d101.5977339!10e5!14m1!1BCgIgAQ!16s%2Fg%2F1tdvm7b0!3m5!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!8m2!3d3.1151538!4d101.5977339!16s%2Fg%2F1tdvm7b0?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D`
- Ensure CTAs consistently use `tel:` for the phone and this single canonical maps link for directions.
- Audit and update any remaining business/config placeholders for consistency (e.g., brand lockups, any WhatsApp constants, business hours labels) so the site reads like a real business.
- Move any remaining hardcoded hero/nav copy into config if it’s currently embedded in components.

**Testing:**

- Run `npm run dev` in `revvup-auto/` and verify header/footer/contact show the correct business name, phone, and address.
- Click phone CTA: confirms it uses `tel:+601110880307`.
- Click directions CTA: opens the correct map location.

---

### Step 2: Redesign NavBar for mobile + accessibility consistency

**Files:**

- `revvup-auto/app/components/NavBar.tsx`
- `revvup-auto/app/page.tsx` (only if section ordering/ids need alignment)
- `revvup-auto/app/globals.css` (only if a shared focus style is needed)

**What:**

- Add a small-screen navigation pattern (hamburger → menu panel) so nav doesn’t disappear below `sm`.
- Keep the nav items anchored to existing section `id`s; add an “active section” visual state (simple scroll spy via IntersectionObserver).
- Add consistent keyboard focus styles (`focus-visible`) for links and buttons.

**Testing:**

- Mobile viewport (<640px): nav is usable; menu opens/closes; menu items scroll to sections.
- Keyboard-only: tab order is logical; focus is visible; Escape closes the menu.

---

### Step 3: Refresh HeroSection for a more “real business” pitch (CTA-only)

**Files:**

- `revvup-auto/app/components/HeroSection.tsx`
- `revvup-auto/app/config/business.ts` (or a new `revvup-auto/app/config/content.ts` if needed)
- `revvup-auto/public/*` (if switching to a local hero image)

**What:**

- Replace placeholder/generic copy with a tighter value proposition aligned to RevvUp Auto.
- Make CTAs consistent with the rest of the site:
  - Primary: Call now (`tel:`)
  - Secondary: Get directions (maps link)
- Use a tasteful stock-style hero image with stable loading:
  - Prefer downloading and storing it in `public/` (avoids third-party runtime dependency)
  - If kept external, use a stable provider URL and ensure it behaves well on mobile

**Testing:**

- Desktop + mobile: hero content doesn’t overflow, CTAs remain above the fold, motion doesn’t feel distracting.
- CTA clicks behave as expected.

---

### Step 4: Unify Services + Testimonials card styles and clean up repeated logic

**Files:**

- `revvup-auto/app/components/ServicesSection.tsx`
- `revvup-auto/app/components/TestimonialsSection.tsx`
- `revvup-auto/app/config/services.ts`
- `revvup-auto/app/config/testimonials.ts`

**What:**

- Align card rhythm across sections (consistent padding, border/shadow behavior, heading sizes).
- Make the services icon mapping easier to maintain (centralized mapping or data-driven key → icon resolution).
- Remove duplicated star rendering logic by extracting a small helper/component used within `TestimonialsSection`.
- Make testimonials feel more believable (e.g., remove “2 weeks ago” strings or switch to a stable `dateLabel` field in config).

**Testing:**

- Visual scan: services/testimonials have consistent card styling and spacing.
- Responsive: 1-col on mobile, 2-col on small tablets (as appropriate), 3-col on desktop.

---

### Step 5: Make Contact + Footer production-ready (CTA-only)

**Files:**

- `revvup-auto/app/components/ContactSection.tsx`
- `revvup-auto/app/components/FooterSection.tsx`
- `revvup-auto/app/config/business.ts`

**What:**

- Replace the “map placeholder” messaging with a real, clean CTA surface:
  - Option A: embedded map iframe
  - Option B: a styled “Directions” card with a static preview + link
- Ensure phone/address are clickable and consistent with global CTA styling.
- Expand footer to include quick in-page links (Services, Testimonials, Contact), plus business address/phone.

**Testing:**

- Contact section looks intentional (no placeholder text).
- Footer links scroll correctly to section anchors.

---

### Step 6: Global polish pass (consistency + reduced motion)

**Files:**

- `revvup-auto/app/globals.css`
- `revvup-auto/app/components/*` (only targeted updates)
- `revvup-auto/README.md`

**What:**

- Add/standardize `focus-visible` styles site-wide.
- Respect `prefers-reduced-motion` by reducing/turning off non-essential animations.
- Run a final pass to unify section headings/subheadings and spacing.
- Update README with how to run + what business details are configured where.

**Testing:**

- Run `npm run lint`.
- Manual QA: mobile + desktop, keyboard navigation, reduced-motion check in devtools.

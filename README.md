# RevvUp Auto

Professional auto workshop landing site built with Next.js for RevvUp Auto, based in Taman Mayang, Petaling Jaya.

## Overview

This repository contains a single-page business site with a conversion-first layout:

1. Capture attention with a high-impact hero and immediate call/directions CTA.
2. Explain core workshop services clearly.
3. Build confidence with customer testimonials.
4. Drive visit intent through clear workshop contact and location details.

The app is intentionally data-driven for business content and component-driven for UI composition.

## Architecture At A Glance

### Application Shape

- App Router project with top-level layout in `app/layout.tsx`
- Main page orchestration in `app/page.tsx`
- Static business/content data in `app/config/*`
- Presentational UI sections in `app/components/*`

### Render Composition

`app/page.tsx` renders sections in this order:

1. `NavBar`
2. `HeroSection`
3. `ServicesSection`
4. `TestimonialsSection`
5. `ContactSection`
6. `FooterSection`

This creates a clear funnel from awareness to trust to contact action.

### Data Flow

Business content is centralized in `app/config` and consumed by components:

-- `business.ts`: brand constants, call/directions CTA labels, hero copy, address, phone, business hours, map URLs, footer copy, testimonial summary labels

- `services.ts`: service cards and icon keys
- `testimonials.ts`: customer testimonials with rating and recency labels

UI components import these modules directly, so most content updates require no component logic changes.

## Component Behavior (Engineering Notes)

### Navigation and CTA Surface

- `NavBar`: fixed header with brand lockup, call CTA, and directions CTA. Includes a mobile menu and active section highlighting.

### Hero and Primary CTA

- `HeroSection`: animated entry content, external hero image background, gradient overlay, call CTA, and directions CTA

### Services and Value Explanation

- `ServicesSection`: maps `services` config into cards using an icon map (`ServiceIconKey` -> Lucide icon)
- Uses `motion` reveal and hover transitions for card entrance and interaction feedback

### Testimonials and Social Proof

- `TestimonialsSection`: renders testimonial cards with dynamic star rows based on `rating`
- Includes a bottom summary badge using constants from `business.ts`

### Contact and Location

- `ContactSection`: displays address, phone, and business hours sourced from config
- Includes a live map iframe embed via `MAPS_EMBED_URL`
- Call and directions CTA buttons are CTA-only (no form)

### Footer

- `FooterSection`: brand lockup and auto-updating copyright year

## Tech Stack

- Next.js 16.2.3
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4
- Motion 12.38.0
- Lucide React 1.8.0
- ESLint 9 with `eslint-config-next`

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
```

### Production Start

```bash
npm start
```

### Lint

```bash
npm run lint
```

## Scripts

- `npm run dev`: Start local development server
- `npm run build`: Create production build
- `npm start`: Run built app in production mode
- `npm run lint`: Run ESLint checks

## Project Structure

```text
app/
  components/        UI sections and reusable blocks
  config/            Business content and data models
  globals.css        Global styles
  layout.tsx         Root layout and metadata
  page.tsx           Homepage composition
public/              Static assets
```

## Key Files

- `app/page.tsx`: Main section composition and funnel order
- `app/layout.tsx`: App metadata and root HTML/body setup
  -- `app/config/business.ts`: Contact + CTA constants and hero copy
- `app/config/services.ts`: Service definitions and icon key typing
- `app/config/testimonials.ts`: Testimonial data source

## Configuration

No environment variables are required for the current app behavior.

To change business content, edit:

- `app/config/business.ts`
  - `CONTACT_PHONE`
  - `CONTACT_PHONE_DISPLAY`
  - `PHONE_TEL_URL`
  - `HERO_IMAGE_URL`
  - `HERO_BADGE_TEXT`
  - `HERO_HEADING`
  - `HERO_HEADING_HIGHLIGHT`
  - `HERO_SUBHEADING`
  - `HERO_PRIMARY_CTA_LABEL`
  - `HERO_SECONDARY_CTA_LABEL`
  - `ADDRESS_LINE_1`
  - `ADDRESS_LINE_2`
  - `BUSINESS_HOURS_WEEKDAYS`
  - `BUSINESS_HOURS_SUNDAY`
  - `MAPS_URL`
  - `MAPS_EMBED_URL`
  - `FOOTER_COMPANY_NAME`
- `app/config/services.ts` for service cards
- `app/config/testimonials.ts` for testimonial entries

## Known Limitations

- No booking form or backend lead capture endpoint is implemented yet.
- Hero background image is externally hosted.
- Contact map is a placeholder panel; no live Google Maps iframe is embedded.
- Contact actions are direct tel/WhatsApp style links with no analytics instrumentation by default.

## Deployment Notes

- Standard Next.js flow: `npm run build` then `npm start`
- Deployable on Vercel and other Next.js-compatible hosts

## Maintenance Notes

This repo includes a rule in `AGENTS.md` indicating this Next.js version may differ from older patterns. Before framework-level changes, verify against local docs in:

`node_modules/next/dist/docs/`

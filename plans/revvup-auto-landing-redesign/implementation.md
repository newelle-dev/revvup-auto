# RevvUp Auto Landing Redesign

## Goal

Refresh the RevvUp Auto single-page landing so the CTA surface is call/directions only, content reflects the real business details, and all sections feel consistent, accessible, and production-ready.

## Prerequisites

Make sure that the use is currently on the `revvup-auto-landing-redesign` branch before beginning implementation.
If not, move them to the correct branch. If the branch does not exist, create it from main.

### Step-by-Step Instructions

#### Step 1: Update business identity + contact constants

- [ ] Update business constants (brand, phone, address, maps) and add CTA labels + nav link data.
- [ ] Copy and paste code below into `app/config/business.ts`:

```ts
export const BRAND_NAME_PREFIX = "RevvUp";
export const BRAND_NAME_SUFFIX = "Auto";

export const CONTACT_PHONE = "+601110880307";
export const CONTACT_PHONE_DISPLAY = "+60 11-1088 0307";
export const PHONE_TEL_URL = `tel:${CONTACT_PHONE}`;

export const WHATSAPP_URL = "https://wa.me/601110880307";

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=2000";

export const HERO_BADGE_TEXT = "4.8/5 Star Google Rating";

export const ADDRESS_LINE_1 = "87, Jalan SS 25/32, Taman Mayang,";
export const ADDRESS_LINE_2 = "47301 Petaling Jaya, Selangor";

export const BUSINESS_HOURS_WEEKDAYS = "Monday - Saturday: 9:00 AM - 6:00 PM";
export const BUSINESS_HOURS_SUNDAY = "Sunday: Closed";

export const MAPS_URL =
  "https://www.google.com/maps/place/RevvUp+Auto+Sdn+Bhd/@3.1152133,101.5978254,15z/data=!4m17!1m10!3m9!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!2sRevvUp+Auto+Sdn+Bhd!8m2!3d3.1151538!4d101.5977339!10e5!14m1!1BCgIgAQ!16s%2Fg%2F1tdvm7b0!3m5!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!8m2!3d3.1151538!4d101.5977339!16s%2Fg%2F1tdvm7b0?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D";

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const NAV_PRIMARY_CTA_LABEL = "Call Now";
export const NAV_SECONDARY_CTA_LABEL = "Get Directions";

export const FOOTER_COMPANY_NAME = "RevvUp Auto Sdn Bhd";

export const TESTIMONIAL_SUMMARY_LABEL = "Excellent";
export const TESTIMONIAL_SUMMARY_TEXT = "Based on 150+ reviews";
```

- [ ] Update the NavBar CTA to use the tel link and new label.
- [ ] Copy and paste code below into `app/components/NavBar.tsx`:

```tsx
import { Phone, Zap } from "lucide-react";

import {
  BRAND_NAME_PREFIX,
  BRAND_NAME_SUFFIX,
  NAV_PRIMARY_CTA_LABEL,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function NavBar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-secondary/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Zap className="w-6 h-6 text-white fill-current" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-white uppercase">
            {BRAND_NAME_PREFIX}
            <span className="text-primary">{BRAND_NAME_SUFFIX}</span>
          </span>
        </div>
        <a
          href={PHONE_TEL_URL}
          className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
          aria-label={NAV_PRIMARY_CTA_LABEL}
        >
          <Phone className="w-5 h-5" />
          <span>{NAV_PRIMARY_CTA_LABEL}</span>
        </a>
      </div>
    </nav>
  );
}
```

- [ ] Update the contact phone display to the new business constant and make it clickable.
- [ ] Copy and paste code below into `app/components/ContactSection.tsx`:

```tsx
import { Clock, MapPin, Phone } from "lucide-react";

import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  BUSINESS_HOURS_SUNDAY,
  BUSINESS_HOURS_WEEKDAYS,
  CONTACT_PHONE_DISPLAY,
  MAPS_URL,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-8 tracking-tight">
              Visit Our Workshop
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    Address
                  </h4>
                  <p className="text-slate-600">
                    {ADDRESS_LINE_1}
                    <br />
                    {ADDRESS_LINE_2}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    Contact
                  </h4>
                  <a
                    href={PHONE_TEL_URL}
                    className="text-slate-600 hover:text-secondary transition-colors"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    Business Hours
                  </h4>
                  <p className="text-slate-600">
                    {BUSINESS_HOURS_WEEKDAYS}
                    <br />
                    {BUSINESS_HOURS_SUNDAY}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all"
              >
                <MapPin className="w-5 h-5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-100">
            <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
              <MapPin className="w-16 h-16 mb-4 opacity-20" />
              <p className="font-medium">Interactive Map Embed Placeholder</p>
              <p className="text-sm mt-2">
                In a production environment, you would insert your Google Maps
                iframe here.
              </p>
              {/* Real iframe would go here:
              <iframe
                src="https://www.google.com/maps/embed?pb=..."
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
              */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] Add the business phone line to the footer for consistency.
- [ ] Copy and paste code below into `app/components/FooterSection.tsx`:

```tsx
import { Phone, Zap } from "lucide-react";

import {
  BRAND_NAME_PREFIX,
  BRAND_NAME_SUFFIX,
  CONTACT_PHONE_DISPLAY,
  FOOTER_COMPANY_NAME,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function FooterSection() {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="bg-primary p-1 rounded-lg">
            <Zap className="w-4 h-4 text-white fill-current" />
          </div>
          <span className="text-lg font-extrabold tracking-tighter uppercase">
            {BRAND_NAME_PREFIX}
            <span className="text-primary">{BRAND_NAME_SUFFIX}</span>
          </span>
        </div>
        <p className="text-slate-400 text-sm mb-2">{FOOTER_COMPANY_NAME}</p>
        <a
          href={PHONE_TEL_URL}
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
        >
          <Phone className="w-4 h-4" />
          {CONTACT_PHONE_DISPLAY}
        </a>
        <p className="text-slate-500 text-xs mt-6">
          &copy; {new Date().getFullYear()} {FOOTER_COMPANY_NAME}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
```

##### Step 1 Verification Checklist

- [ ] Run `npm run dev` in `revvup-auto/` and confirm the header, contact, and footer show the updated phone and address.
- [ ] Click the phone CTA in the header and footer and confirm it uses `tel:+601110880307`.
- [ ] Click the directions CTA and confirm it opens the canonical maps link.

#### Step 1 STOP & COMMIT

**STOP & COMMIT:** Agent must stop here and wait for the user to test, stage, and commit the change.

#### Step 2: Redesign NavBar for mobile + active section state

- [ ] Replace the NavBar with a mobile menu, scroll spy, and accessible focus states.
- [ ] Copy and paste code below into `app/components/NavBar.tsx`:

```tsx
"use client";

import { MapPin, Menu, Phone, X, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import {
  BRAND_NAME_PREFIX,
  BRAND_NAME_SUFFIX,
  MAPS_URL,
  NAV_LINKS,
  NAV_PRIMARY_CTA_LABEL,
  NAV_SECONDARY_CTA_LABEL,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const sectionIds = useMemo(
    () => NAV_LINKS.map((link) => link.href.replace("#", "")),
    [],
  );

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.6, 1],
        rootMargin: "-40% 0px -45% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [sectionIds]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-secondary/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary rounded-full"
        >
          <div className="bg-primary p-1.5 rounded-lg">
            <Zap className="w-6 h-6 text-white fill-current" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-white uppercase">
            {BRAND_NAME_PREFIX}
            <span className="text-primary">{BRAND_NAME_SUFFIX}</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary rounded-full px-2 py-1 ${
                    isActive ? "text-primary" : "text-white/80 hover:text-white"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <a
              href={PHONE_TEL_URL}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-4 h-4" />
              {NAV_PRIMARY_CTA_LABEL}
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 text-white/90 hover:text-white hover:border-white/40 px-4 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4" />
              {NAV_SECONDARY_CTA_LABEL}
            </a>
          </div>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-200 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 bg-secondary/95 border-t border-white/10 backdrop-blur-md">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-secondary ${
                    isActive
                      ? "bg-white/10 text-primary"
                      : "text-white/80 hover:text-white hover:bg-white/5"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <a
              href={PHONE_TEL_URL}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-xl font-semibold transition-all"
              onClick={handleLinkClick}
            >
              <Phone className="w-4 h-4" />
              {NAV_PRIMARY_CTA_LABEL}
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/90 hover:text-white hover:border-white/40 px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
              onClick={handleLinkClick}
            >
              <MapPin className="w-4 h-4" />
              {NAV_SECONDARY_CTA_LABEL}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
```

- [ ] Confirm the section ids in `app/page.tsx` remain `hero`, `services`, `testimonials`, and `contact`. No code change required.

##### Step 2 Verification Checklist

- [ ] Mobile viewport (<640px): menu opens/closes, links scroll to sections, and Escape closes the menu.
- [ ] Desktop: active section state highlights as you scroll.
- [ ] Keyboard-only: tab order is logical and focus is visible on links/buttons.

#### Step 2 STOP & COMMIT

**STOP & COMMIT:** Agent must stop here and wait for the user to test, stage, and commit the change.

#### Step 3: Refresh HeroSection copy + CTA-only actions

- [ ] Add hero copy and CTA labels to the business config, removing the WhatsApp constant.
- [ ] Copy and paste code below into `app/config/business.ts`:

```ts
export const BRAND_NAME_PREFIX = "RevvUp";
export const BRAND_NAME_SUFFIX = "Auto";

export const CONTACT_PHONE = "+601110880307";
export const CONTACT_PHONE_DISPLAY = "+60 11-1088 0307";
export const PHONE_TEL_URL = `tel:${CONTACT_PHONE}`;

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=2000";

export const HERO_BADGE_TEXT = "4.8/5 Google Reviews";
export const HERO_HEADING = "Trusted Auto Care in Petaling Jaya";
export const HERO_HEADING_HIGHLIGHT = "Done Right the First Time.";
export const HERO_SUBHEADING =
  "From routine servicing to diagnostics, RevvUp Auto keeps your vehicle reliable and safe. Call now for same-day availability and transparent pricing.";
export const HERO_PRIMARY_CTA_LABEL = "Call Now";
export const HERO_SECONDARY_CTA_LABEL = "Get Directions";

export const ADDRESS_LINE_1 = "87, Jalan SS 25/32, Taman Mayang,";
export const ADDRESS_LINE_2 = "47301 Petaling Jaya, Selangor";

export const BUSINESS_HOURS_WEEKDAYS = "Monday - Saturday: 9:00 AM - 6:00 PM";
export const BUSINESS_HOURS_SUNDAY = "Sunday: Closed";

export const MAPS_URL =
  "https://www.google.com/maps/place/RevvUp+Auto+Sdn+Bhd/@3.1152133,101.5978254,15z/data=!4m17!1m10!3m9!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!2sRevvUp+Auto+Sdn+Bhd!8m2!3d3.1151538!4d101.5977339!10e5!14m1!1BCgIgAQ!16s%2Fg%2F1tdvm7b0!3m5!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!8m2!3d3.1151538!4d101.5977339!16s%2Fg%2F1tdvm7b0?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D";

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const NAV_PRIMARY_CTA_LABEL = "Call Now";
export const NAV_SECONDARY_CTA_LABEL = "Get Directions";

export const FOOTER_COMPANY_NAME = "RevvUp Auto Sdn Bhd";

export const TESTIMONIAL_SUMMARY_LABEL = "Excellent";
export const TESTIMONIAL_SUMMARY_TEXT = "Based on 150+ reviews";
```

- [ ] Replace the HeroSection copy and switch CTA buttons to call/directions.
- [ ] Copy and paste code below into `app/components/HeroSection.tsx`:

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import { MapPin, Phone } from "lucide-react";

import {
  HERO_BADGE_TEXT,
  HERO_HEADING,
  HERO_HEADING_HIGHLIGHT,
  HERO_IMAGE_URL,
  HERO_PRIMARY_CTA_LABEL,
  HERO_SECONDARY_CTA_LABEL,
  HERO_SUBHEADING,
  MAPS_URL,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE_URL}
          alt="RevvUp Auto workshop"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-r from-secondary via-secondary/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-6">
            <span className="text-yellow-400">⭐️</span>
            <span className="text-white font-medium text-sm">
              {HERO_BADGE_TEXT}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
            {HERO_HEADING}
            <br />
            <span className="text-primary">{HERO_HEADING_HIGHLIGHT}</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            {HERO_SUBHEADING}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={PHONE_TEL_URL}
              className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:-translate-y-1"
            >
              <Phone className="w-6 h-6" />
              <span>{HERO_PRIMARY_CTA_LABEL}</span>
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              <MapPin className="w-5 h-5" />
              <span>{HERO_SECONDARY_CTA_LABEL}</span>
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-primary/10 blur-[120px] rounded-full -mr-20 -mb-20" />
    </section>
  );
}
```

##### Step 3 Verification Checklist

- [ ] Hero copy matches RevvUp Auto messaging and CTAs are call + directions.
- [ ] Primary CTA uses `tel:+601110880307` and secondary CTA opens the maps link.
- [ ] Reduced-motion preference disables the hero entrance animation.

#### Step 3 STOP & COMMIT

**STOP & COMMIT:** Agent must stop here and wait for the user to test, stage, and commit the change.

#### Step 4: Unify Services + Testimonials styling and clean repeated logic

- [ ] Centralize the service icon mapping and refine service copy styling.
- [ ] Copy and paste code below into `app/config/services.ts`:

```ts
import { Activity, Shield, Wind, Wrench, type LucideIcon } from "lucide-react";

export type ServiceIconKey = "wrench" | "activity" | "shield" | "wind";

export type ServiceItem = {
  icon: ServiceIconKey;
  title: string;
  text: string;
};

export const serviceIconMap: Record<ServiceIconKey, LucideIcon> = {
  wrench: Wrench,
  activity: Activity,
  shield: Shield,
  wind: Wind,
};

export const services: ServiceItem[] = [
  {
    icon: "wrench",
    title: "General Servicing",
    text: "Oil changes, filter replacements, and scheduled mileage maintenance.",
  },
  {
    icon: "activity",
    title: "Engine Diagnostics",
    text: "Advanced computer diagnostics to find and fix the root of the problem.",
  },
  {
    icon: "shield",
    title: "Brake & Suspension",
    text: "Keep your family safe with professional brake pad and rotor replacements.",
  },
  {
    icon: "wind",
    title: "Aircond Servicing",
    text: "Comprehensive A/C checks and gas top-ups to beat the Malaysian heat.",
  },
];
```

- [ ] Update ServicesSection card styling and motion behavior with reduced-motion support.
- [ ] Copy and paste code below into `app/components/ServicesSection.tsx`:

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

import { serviceIconMap, services } from "@/app/config/services";

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">
            Our Professional Services
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.icon];

            return (
              <motion.div
                key={service.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -8, transition: { duration: 0.2, ease: "easeOut" } }
                }
                viewport={{ once: true, margin: "-20%" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
              >
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                  className="bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner"
                >
                  <Icon className="w-8 h-8" />
                </motion.div>

                <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">{service.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] Refresh testimonial data to use stable date labels.
- [ ] Copy and paste code below into `app/config/testimonials.ts`:

```ts
export type TestimonialItem = {
  name: string;
  rating: number;
  text: string;
  dateLabel: string;
};

export const testimonials: TestimonialItem[] = [
  {
    name: "Tan Ah Kow",
    rating: 5,
    text: "Excellent service! They fixed my engine issue that other workshops couldn't find. Highly professional and efficient.",
    dateLabel: "Taman Mayang",
  },
  {
    name: "Sarah Lim",
    rating: 5,
    text: "Very professional and honest. The aircond servicing was quick and now it's ice cold. Perfect for the PJ heat!",
    dateLabel: "Petaling Jaya",
  },
  {
    name: "Raj Kumar",
    rating: 5,
    text: "Fair pricing and great communication. They explained everything clearly before starting the work. No hidden costs.",
    dateLabel: "Damansara Utama",
  },
];
```

- [ ] Update TestimonialsSection to share star rendering and align card styling with services.
- [ ] Copy and paste code below into `app/components/TestimonialsSection.tsx`:

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

import {
  TESTIMONIAL_SUMMARY_LABEL,
  TESTIMONIAL_SUMMARY_TEXT,
} from "@/app/config/business";
import { testimonials } from "@/app/config/testimonials";

type StarRowProps = {
  count: number;
  className: string;
};

function StarRow({ count, className }: StarRowProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} className={className} />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">
            What Our Customers Say
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <StarRow
                count={testimonial.rating}
                className="w-5 h-5 text-yellow-400 fill-current"
              />

              <p className="text-slate-700 italic mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-secondary">
                    {testimonial.name}
                  </h4>
                  <p className="text-slate-500 text-sm">
                    {testimonial.dateLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-6 py-3 rounded-full">
            <span className="text-secondary font-semibold">
              {TESTIMONIAL_SUMMARY_LABEL}
            </span>
            <StarRow
              count={5}
              className="w-4 h-4 text-green-500 fill-current"
            />
            <span className="text-slate-500 text-sm ml-2">
              {TESTIMONIAL_SUMMARY_TEXT}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
```

##### Step 4 Verification Checklist

- [ ] Services and testimonials cards share consistent padding, borders, and shadow behavior.
- [ ] Service icons still render correctly and are driven by the centralized map.
- [ ] Testimonials display new `dateLabel` values and shared star rendering.

#### Step 4 STOP & COMMIT

**STOP & COMMIT:** Agent must stop here and wait for the user to test, stage, and commit the change.

#### Step 5: Make Contact + Footer production-ready (CTA-only)

- [ ] Add a dedicated embed URL for the Google Maps iframe.
- [ ] Copy and paste code below into `app/config/business.ts`:

```ts
export const BRAND_NAME_PREFIX = "RevvUp";
export const BRAND_NAME_SUFFIX = "Auto";

export const CONTACT_PHONE = "+601110880307";
export const CONTACT_PHONE_DISPLAY = "+60 11-1088 0307";
export const PHONE_TEL_URL = `tel:${CONTACT_PHONE}`;

export const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=2000";

export const HERO_BADGE_TEXT = "4.8/5 Google Reviews";
export const HERO_HEADING = "Trusted Auto Care in Petaling Jaya";
export const HERO_HEADING_HIGHLIGHT = "Done Right the First Time.";
export const HERO_SUBHEADING =
  "From routine servicing to diagnostics, RevvUp Auto keeps your vehicle reliable and safe. Call now for same-day availability and transparent pricing.";
export const HERO_PRIMARY_CTA_LABEL = "Call Now";
export const HERO_SECONDARY_CTA_LABEL = "Get Directions";

export const ADDRESS_LINE_1 = "87, Jalan SS 25/32, Taman Mayang,";
export const ADDRESS_LINE_2 = "47301 Petaling Jaya, Selangor";

export const BUSINESS_HOURS_WEEKDAYS = "Monday - Saturday: 9:00 AM - 6:00 PM";
export const BUSINESS_HOURS_SUNDAY = "Sunday: Closed";

export const MAPS_URL =
  "https://www.google.com/maps/place/RevvUp+Auto+Sdn+Bhd/@3.1152133,101.5978254,15z/data=!4m17!1m10!3m9!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!2sRevvUp+Auto+Sdn+Bhd!8m2!3d3.1151538!4d101.5977339!10e5!14m1!1BCgIgAQ!16s%2Fg%2F1tdvm7b0!3m5!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!8m2!3d3.1151538!4d101.5977339!16s%2Fg%2F1tdvm7b0?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=RevvUp+Auto+Sdn+Bhd,+87,+Jalan+SS+25/32,+Taman+Mayang,+Petaling+Jaya&output=embed";

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const NAV_PRIMARY_CTA_LABEL = "Call Now";
export const NAV_SECONDARY_CTA_LABEL = "Get Directions";

export const FOOTER_COMPANY_NAME = "RevvUp Auto Sdn Bhd";

export const TESTIMONIAL_SUMMARY_LABEL = "Excellent";
export const TESTIMONIAL_SUMMARY_TEXT = "Based on 150+ reviews";
```

- [ ] Replace the contact map placeholder with a real iframe and CTA pair.
- [ ] Copy and paste code below into `app/components/ContactSection.tsx`:

```tsx
import { Clock, MapPin, Phone } from "lucide-react";

import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  BUSINESS_HOURS_SUNDAY,
  BUSINESS_HOURS_WEEKDAYS,
  CONTACT_PHONE_DISPLAY,
  MAPS_EMBED_URL,
  MAPS_URL,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-8 tracking-tight">
              Visit Our Workshop
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    Address
                  </h4>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-secondary transition-colors"
                  >
                    {ADDRESS_LINE_1}
                    <br />
                    {ADDRESS_LINE_2}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    Contact
                  </h4>
                  <a
                    href={PHONE_TEL_URL}
                    className="text-slate-600 hover:text-secondary transition-colors"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">
                    Business Hours
                  </h4>
                  <p className="text-slate-600">
                    {BUSINESS_HOURS_WEEKDAYS}
                    <br />
                    {BUSINESS_HOURS_SUNDAY}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={PHONE_TEL_URL}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-secondary hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all"
              >
                <MapPin className="w-5 h-5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
            <iframe
              src={MAPS_EMBED_URL}
              title="RevvUp Auto workshop location"
              className="absolute inset-0 w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <p className="text-sm font-semibold text-secondary">
                RevvUp Auto Sdn Bhd
              </p>
              <p className="text-xs text-slate-500">
                {ADDRESS_LINE_1} {ADDRESS_LINE_2}
              </p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary/80"
              >
                <MapPin className="w-3 h-3" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] Expand the footer with quick links and full business contact details.
- [ ] Copy and paste code below into `app/components/FooterSection.tsx`:

```tsx
import { MapPin, Phone, Zap } from "lucide-react";

import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  BRAND_NAME_PREFIX,
  BRAND_NAME_SUFFIX,
  CONTACT_PHONE_DISPLAY,
  FOOTER_COMPANY_NAME,
  MAPS_URL,
  NAV_LINKS,
  PHONE_TEL_URL,
} from "@/app/config/business";

export function FooterSection() {
  return (
    <footer className="bg-secondary text-white py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary p-1 rounded-lg">
                <Zap className="w-4 h-4 text-white fill-current" />
              </div>
              <span className="text-lg font-extrabold tracking-tighter uppercase">
                {BRAND_NAME_PREFIX}
                <span className="text-primary">{BRAND_NAME_SUFFIX}</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Professional auto servicing and diagnostics in Taman Mayang,
              Petaling Jaya. Call or visit us for transparent advice and
              same-day availability.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.filter((link) => link.href !== "#hero").map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Visit Us
            </h4>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 mt-0.5" />
              <span>
                {ADDRESS_LINE_1}
                <br />
                {ADDRESS_LINE_2}
              </span>
            </a>
            <a
              href={PHONE_TEL_URL}
              className="mt-4 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              {CONTACT_PHONE_DISPLAY}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-500 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {FOOTER_COMPANY_NAME}. All rights
            reserved.
          </span>
          <span>87, Jalan SS 25/32, Taman Mayang, Petaling Jaya</span>
        </div>
      </div>
    </footer>
  );
}
```

##### Step 5 Verification Checklist

- [ ] Contact section shows an embedded map and both call + directions CTAs.
- [ ] Address and phone are clickable and point to the correct tel/maps links.
- [ ] Footer quick links scroll to sections and contact info matches the business details.

#### Step 5 STOP & COMMIT

**STOP & COMMIT:** Agent must stop here and wait for the user to test, stage, and commit the change.

#### Step 6: Global polish pass (focus + reduced motion + README)

- [ ] Add global focus-visible and reduced-motion styles.
- [ ] Copy and paste code below into `app/globals.css`:

```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;600;700;800&display=swap");
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;

  --color-primary: #e11d48;
  --color-secondary: #0f172a;
}

@layer base {
  body {
    @apply font-sans bg-white text-slate-900 antialiased;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    @apply font-display;
  }

  a,
  button {
    @apply focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] Update README to reflect CTA-only, maps embed, and updated configuration constants.
- [ ] Copy and paste code below into `README.md`:

````md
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

- `business.ts`: brand constants, call/directions CTA labels, hero copy, address, phone, business hours, map URLs, footer copy, testimonial summary labels
- `services.ts`: service cards and icon key typing
- `testimonials.ts`: customer testimonials with rating and location labels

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

- `FooterSection`: brand lockup, quick links, and business contact details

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
````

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
- `app/config/business.ts`: Contact + CTA constants and hero copy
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
- Contact actions are direct tel/directions links with no analytics instrumentation by default.

## Deployment Notes

- Standard Next.js flow: `npm run build` then `npm start`
- Deployable on Vercel and other Next.js-compatible hosts

## Maintenance Notes

This repo includes a rule in `AGENTS.md` indicating this Next.js version may differ from older patterns. Before framework-level changes, verify against local docs in:

`node_modules/next/dist/docs/`

```

##### Step 6 Verification Checklist
- [ ] Focus-visible styles appear on links and buttons site-wide.
- [ ] Reduced-motion preference eliminates entrance animations.
- [ ] README accurately reflects CTA-only behavior and maps embed configuration.

#### Step 6 STOP & COMMIT
**STOP & COMMIT:** Agent must stop here and wait for the user to test, stage, and commit the change.
```

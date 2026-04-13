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
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-transparent" />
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

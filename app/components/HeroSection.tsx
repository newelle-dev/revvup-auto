"use client";

import { motion } from "motion/react";
import { ChevronRight, MessageCircle } from "lucide-react";

import { HERO_BADGE_TEXT, HERO_IMAGE_URL, WHATSAPP_URL } from "@/app/config/business";

export function HeroSection() {
  return (
    <section id="hero" className="relative h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE_URL}
          alt="Luxury Car Engine"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-6">
            <span className="text-yellow-400">⭐️</span>
            <span className="text-white font-medium text-sm">{HERO_BADGE_TEXT}</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
            Expert Auto Care <br />
            <span className="text-primary">You Can Trust.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            Top-rated car repair and maintenance in Taman Mayang, Petaling Jaya.
            {" "}
            We keep your vehicle running at its peak performance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:-translate-y-1"
            >
              <MessageCircle className="w-6 h-6" />
              <span>WhatsApp Us for a Quote</span>
            </a>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              <span>Our Services</span>
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-primary/10 blur-[120px] rounded-full -mr-20 -mb-20" />
    </section>
  );
}

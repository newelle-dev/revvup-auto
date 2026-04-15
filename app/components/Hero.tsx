import { motion } from "motion/react";
import { Star, MessageCircle, ChevronRight, Check, Shield, Wrench, Zap, MapPin } from "lucide-react";
import React from "react";

export default function Hero({}: {}) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-secondary">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-8">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-slate-300 font-medium text-sm border-l border-white/20 pl-2 ml-1">4.8/5 Google Rating</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              Expert Auto Care <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400">You Can Trust.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 mb-10 leading-relaxed max-w-lg">
              Top-rated car repair and maintenance in Taman Mayang, Petaling Jaya. We keep your vehicle running at its peak performance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="https://wa.me/601110880307" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-[0_0_30px_rgba(225,29,72,0.3)] hover:-translate-y-1">
                <MessageCircle className="w-6 h-6" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href="https://www.google.com/maps/place/RevvUp+Auto+Sdn+Bhd/@3.1151538,101.595159,17z/data=!4m15!1m8!3m7!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!2sRevvUp+Auto+Sdn+Bhd!8m2!3d3.1151538!4d101.5977339!10e1!16s%2Fg%2F1tdvm7b0!3m5!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!8m2!3d3.1151538!4d101.5977339!16s%2Fg%2F1tdvm7b0?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-sm px-8 py-4 rounded-xl font-bold text-lg transition-all hover:-translate-y-1"
              >
                <MapPin className="w-5 h-5" />
                <span>Directions</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Check className="w-3 h-3" />
                </div>
                Certified Mechanics
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Check className="w-3 h-3" />
                </div>
                Genuine Parts
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <Check className="w-3 h-3" />
                </div>
                Transparent Pricing
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, ease: "easeOut", delay: 0.2 }} className="relative lg:h-[600px] flex items-center justify-center mt-10 lg:mt-0">
            <div className="relative w-full aspect-square sm:aspect-video lg:aspect-auto lg:h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img src="/work-2.jpg" alt="Luxury Car Engine" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
            </div>

            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -left-6 sm:bottom-10 sm:-left-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 z-20">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">100% Guaranteed</p>
                <p className="text-xs text-slate-500">Quality Workmanship</p>
              </div>
            </motion.div>

            <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -top-6 -right-6 sm:top-10 sm:-right-10 bg-secondary/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/10 flex items-center gap-4 z-20">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                <Wrench className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">10+ Years</p>
                <p className="text-xs text-slate-400">Experience</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

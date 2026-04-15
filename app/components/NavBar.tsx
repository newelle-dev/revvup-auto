import { motion, AnimatePresence } from "motion/react";
import { Menu, X, MessageCircle, Zap } from "lucide-react";
import React from "react";

type NavLink = { name: string; href: string; id: string };

export default function Navbar({
  navLinks,
  activeSection,
  isMenuOpen,
  setIsMenuOpen,
}: {
  navLinks: NavLink[];
  activeSection: string;
  isMenuOpen: boolean;
  setIsMenuOpen: (v: boolean) => void;
}) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-secondary/90 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <a href="#hero" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Zap className="w-6 h-6 text-white fill-current" />
            </div>
            <span className="text-xl font-extrabold tracking-tighter text-white uppercase">
              RevvUp<span className="text-primary">Auto</span>
            </span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`font-medium transition-all duration-300 relative py-2 ${
                activeSection === link.id ? "text-primary" : "text-slate-300 hover:text-white"
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/601110880307"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-semibold transition-all hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>WhatsApp Us</span>
          </a>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block text-lg font-medium transition-colors ${
                    activeSection === link.id ? "text-primary" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/601110880307"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 rounded-xl font-bold transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

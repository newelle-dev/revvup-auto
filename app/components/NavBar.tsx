"use client";

import { MapPin, Menu, Phone, X, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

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
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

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

  useEffect(() => {
    if (isOpen) {
      // move focus into the mobile menu (first link)
      setTimeout(() => firstMobileLinkRef.current?.focus(), 0);
    } else {
      // return focus to the toggle button when menu closes
      toggleButtonRef.current?.focus();
    }
  }, [isOpen]);

  const handleMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab") return;

    const container = menuRef.current;
    if (!container) return;

    const focusable = Array.from(
      container.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.hasAttribute("disabled"));

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    }
  };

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
          ref={menuRef}
          onKeyDown={handleMenuKeyDown}
          aria-hidden={!isOpen}
          role="dialog"
          aria-modal={isOpen}
          className={`md:hidden overflow-hidden transition-opacity duration-200 ${
            isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          style={{ maxHeight: isOpen ? "100vh" : "0px" }}
        >
          <div className="px-6 pb-6 pt-2 bg-secondary/95 border-t border-white/10 backdrop-blur-md">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeSection === link.href.replace("#", "");

              return (
                <a
                  key={link.href}
                  href={link.href}
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  tabIndex={isOpen ? 0 : -1}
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
              tabIndex={isOpen ? 0 : -1}
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-xl font-semibold transition-all"
              onClick={handleLinkClick}
            >
              <Phone className="w-4 h-4" />
              {NAV_PRIMARY_CTA_LABEL}
            </a>
            <a
              href={MAPS_URL}
              tabIndex={isOpen ? 0 : -1}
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

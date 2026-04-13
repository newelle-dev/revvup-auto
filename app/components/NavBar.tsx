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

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

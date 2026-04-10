import { Zap } from "lucide-react";

import {
  BRAND_NAME_PREFIX,
  BRAND_NAME_SUFFIX,
  FOOTER_COMPANY_NAME,
} from "@/app/config/business";

export function FooterSection() {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="bg-primary p-1 rounded-lg">
            <Zap className="w-4 h-4 text-white fill-current" />
          </div>
          <span className="text-lg font-extrabold tracking-tighter uppercase">
            {BRAND_NAME_PREFIX}
            <span className="text-primary">{BRAND_NAME_SUFFIX}</span>
          </span>
        </div>
        <p className="text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} {FOOTER_COMPANY_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

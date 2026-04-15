import { Zap } from "lucide-react";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="bg-primary p-1 rounded-lg">
            <Zap className="w-4 h-4 text-white fill-current" />
          </div>
          <span className="text-lg font-extrabold tracking-tighter uppercase">RevvUp<span className="text-primary">Auto</span></span>
        </div>
        <p className="text-slate-400 text-sm">&copy; {new Date().getFullYear()} RevvUp Auto Sdn Bhd. All rights reserved.</p>
      </div>
    </footer>
  );
}

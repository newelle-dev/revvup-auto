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
                  <h4 className="font-bold text-lg text-secondary mb-1">Address</h4>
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
                  <h4 className="font-bold text-lg text-secondary mb-1">Contact</h4>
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
                  <h4 className="font-bold text-lg text-secondary mb-1">Business Hours</h4>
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
              <p className="text-sm font-semibold text-secondary">RevvUp Auto Sdn Bhd</p>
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

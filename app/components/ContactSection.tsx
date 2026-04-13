import { Clock, MapPin, Phone } from "lucide-react";

import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  BUSINESS_HOURS_SUNDAY,
  BUSINESS_HOURS_WEEKDAYS,
  CONTACT_PHONE_DISPLAY,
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
                  <p className="text-slate-600">
                    {ADDRESS_LINE_1}
                    <br />
                    {ADDRESS_LINE_2}
                  </p>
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

            <div className="mt-12">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all"
              >
                <MapPin className="w-5 h-5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-100">
            <div className="absolute inset-0 bg-slate-200 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
              <MapPin className="w-16 h-16 mb-4 opacity-20" />
              <p className="font-medium">Interactive Map Embed Placeholder</p>
              <p className="text-sm mt-2">
                In a production environment, you would insert your Google Maps iframe here.
              </p>
              {/* Real iframe would go here:
              <iframe
                src="https://www.google.com/maps/embed?pb=..."
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
              */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

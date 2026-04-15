import { MapPin, Phone, Clock } from "lucide-react";
import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-8 tracking-tight">Visit Our Workshop</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">Address</h4>
                  <p className="text-slate-600">87, Jalan SS 25/32, Taman Mayang,<br/>47301 Petaling Jaya, Selangor</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">Contact</h4>
                  <p className="text-slate-600">+60 11-1088 0307</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary h-fit">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-secondary mb-1">Business Hours</h4>
                  <p className="text-slate-600">Monday - Saturday: 9:00 AM - 6:00 PM<br/>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a href="https://www.google.com/maps/place/RevvUp+Auto+Sdn+Bhd/@3.1151538,101.595159,17z/data=!4m15!1m8!3m7!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!2sRevvUp+Auto+Sdn+Bhd!8m2!3d3.1151538!4d101.5977339!10e1!16s%2Fg%2F1tdvm7b0!3m5!1s0x31cc4c196499f22f:0xabc67853f0f9e6fa!8m2!3d3.1151538!4d101.5977339!16s%2Fg%2F1tdvm7b0?entry=ttu" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-bold transition-all">
                <MapPin className="w-5 h-5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-100 bg-slate-100">
            <iframe src="https://maps.google.com/maps?q=RevvUp+Auto+Sdn+Bhd,+87,+Jalan+SS+25/32,+Taman+Mayang,+47301+Petaling+Jaya,+Selangor&t=&z=17&ie=UTF8&iwloc=&output=embed" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="RevvUp Auto Sdn Bhd Location" />
          </div>
        </div>
      </div>
    </section>
  );
}

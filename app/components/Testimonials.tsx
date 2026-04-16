import { Star } from "lucide-react";
import React from "react";

type Testimonial = {
  name: string;
  rating: number;
  text: string;
  date: string;
};

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const marqueeTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">What Our Customers Say</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>

        <div className="relative">
          <div className="testimonial-marquee-track">
            {marqueeTestimonials.map((testimonial, index) => (
              <article key={`${testimonial.name}-${index}`} className="testimonial-card bg-white p-6 rounded-3xl border border-slate-200 relative shadow-sm flex flex-col">
                <div className="flex gap-1 mb-3">{[...Array(testimonial.rating)].map((_, i) => (<Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />))}</div>
                <p className="text-slate-700 italic mb-2 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">{testimonial.name.charAt(0)}</div>
                  <div>
                    <h4 className="font-bold text-secondary">{testimonial.name}</h4>
                    <p className="text-slate-500 text-sm">{testimonial.date}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-6 py-3 rounded-full">
            <span className="text-secondary font-semibold">Excellent</span>
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 text-green-500 fill-current" />))}</div>
            <span className="text-slate-500 text-sm ml-2">Based on 112 Google reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";

import {
  TESTIMONIAL_SUMMARY_LABEL,
  TESTIMONIAL_SUMMARY_TEXT,
} from "@/app/config/business";
import { testimonials } from "@/app/config/testimonials";

type StarRowProps = {
  count: number;
  className: string;
};

function StarRow({ count, className }: StarRowProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, index) => (
        <Star key={index} className={className} />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">
            What Our Customers Say
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <StarRow
                count={testimonial.rating}
                className="w-5 h-5 text-yellow-400 fill-current"
              />

              <p className="text-slate-700 italic mb-6 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-secondary">{testimonial.name}</h4>
                  <p className="text-slate-500 text-sm">{testimonial.dateLabel}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-slate-100 px-6 py-3 rounded-full">
            <span className="text-secondary font-semibold">
              {TESTIMONIAL_SUMMARY_LABEL}
            </span>
            <StarRow
              count={5}
              className="w-4 h-4 text-green-500 fill-current"
            />
            <span className="text-slate-500 text-sm ml-2">
              {TESTIMONIAL_SUMMARY_TEXT}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";

import { serviceIconMap, services } from "@/app/config/services";

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">
            Our Professional Services
          </h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.icon];

            return (
              <motion.div
                key={service.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -8, transition: { duration: 0.2, ease: "easeOut" } }
                }
                viewport={{ once: true, margin: "-20%" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
              >
                <motion.div
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
                  className="bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner"
                >
                  <Icon className="w-8 h-8" />
                </motion.div>

                <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">{service.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

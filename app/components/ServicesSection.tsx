"use client";

import { motion } from "motion/react";
import { Activity, Shield, Wind, Wrench } from "lucide-react";

import { services, ServiceIconKey } from "@/app/config/services";

const iconMap: Record<ServiceIconKey, React.ReactNode> = {
  wrench: <Wrench className="w-8 h-8" />,
  activity: <Activity className="w-8 h-8" />,
  shield: <Shield className="w-8 h-8" />,
  wind: <Wind className="w-8 h-8" />,
};

export function ServicesSection() {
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
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -12,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:border-primary/20 relative overflow-hidden cursor-default"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-150 group-hover:bg-primary/10" />

              <motion.div
                whileHover={{ scale: 1.1 }}
                className="bg-slate-100 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-inner"
              >
                {iconMap[service.icon]}
              </motion.div>

              <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">{service.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

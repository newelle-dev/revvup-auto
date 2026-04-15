import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import React from "react";

export default function FAQ({ faqs, openFaqIndex, setOpenFaqIndex }: { faqs: any[]; openFaqIndex: number | null; setOpenFaqIndex: (i: number | null) => void }) {
  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-secondary mb-4 tracking-tight">Frequently Asked Questions</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)} className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-slate-100 transition-colors">
                <span className="font-bold text-secondary text-lg pr-8">{faq.question}</span>
                <div className={`transition-transform duration-300 ${openFaqIndex === index ? "rotate-180" : ""}`}>
                  <ChevronDown className="w-5 h-5 text-primary" />
                </div>
              </button>

              <AnimatePresence>
                {openFaqIndex === index && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}>
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-200 pt-4">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

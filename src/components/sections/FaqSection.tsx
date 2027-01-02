'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '@/types/database';
import { cn } from '@/lib/utils';

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-blue-soft text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            FAQ
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-3.5">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={cn(
                  'rounded-3xl border transition-all duration-200 overflow-hidden',
                  isOpen
                    ? 'bg-bunny-pink-soft/45 border-bunny-pink/70 shadow-sm'
                    : 'bg-bunny-cream/70 border-bunny-blue/35 hover:border-bunny-pink/50'
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-heading font-semibold text-base sm:text-lg text-bunny-charcoal">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      'w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 transition-transform duration-200 shadow-sm',
                      isOpen && 'rotate-180 bg-bunny-pink'
                    )}
                  >
                    <ChevronDown className="w-4 h-4 text-bunny-charcoal" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm sm:text-[15px] text-bunny-muted leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

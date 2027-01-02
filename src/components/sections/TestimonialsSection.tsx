'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { BunnyLogo } from '@/components/bunny/BunnyLogo';
import type { Testimonial } from '@/types/database';

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const current = testimonials[index % testimonials.length];

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 sm:py-24 bg-bunny-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-pink-soft border border-bunny-pink/60 text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Kind Words from Happy Clients
          </h2>
          <p className="mt-2.5 text-sm text-bunny-muted">
            Data ulasan di bawah ini berupa placeholder hingga review asli ditambahkan melalui Admin Dashboard.
          </p>
        </motion.div>

        <div className="relative">
          <div className="rounded-4xl bg-white border border-bunny-blue/40 shadow-pastel p-8 sm:p-12 text-center min-h-[260px] flex flex-col justify-center">
            <Quote className="w-10 h-10 text-bunny-pink mx-auto mb-4 opacity-80" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.28 }}
              >
                <div className="flex items-center justify-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < current.rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-gray-200'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-base sm:text-lg text-bunny-charcoal leading-relaxed max-w-2xl mx-auto">
                  &ldquo;{current.review}&rdquo;
                </p>

                <div className="mt-7 flex items-center justify-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-bunny-blue-soft border-2 border-bunny-pink/50 flex items-center justify-center overflow-hidden">
                    {current.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={current.avatar_url}
                        alt={current.customer_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <BunnyLogo size={36} />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-heading font-bold text-bunny-charcoal text-sm sm:text-base">
                      {current.customer_name}
                    </p>
                    <p className="text-xs font-semibold text-bunny-pink-deep">
                      {current.service_purchased}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {testimonials.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Testimoni sebelumnya"
                className="w-10 h-10 rounded-full bg-white border border-bunny-blue/50 flex items-center justify-center text-bunny-charcoal shadow-sm hover:bg-bunny-blue-soft transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Lihat testimoni ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      i === index
                        ? 'w-7 bg-gradient-to-r from-bunny-pink-deep to-bunny-blue-deep'
                        : 'w-2.5 bg-bunny-blue/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Testimoni berikutnya"
                className="w-10 h-10 rounded-full bg-white border border-bunny-blue/50 flex items-center justify-center text-bunny-charcoal shadow-sm hover:bg-bunny-pink-soft transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

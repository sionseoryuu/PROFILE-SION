'use client';

import { motion } from 'framer-motion';
import {
  Palette,
  Sparkles,
  LayoutGrid,
  Heart,
  Wand2,
  Camera,
  Gift,
  ArrowRight,
  Check,
} from 'lucide-react';
import type { ServiceItem } from '@/types/database';
import { cn } from '@/lib/utils';

const ICON_MAP = {
  Palette,
  Sparkles,
  LayoutGrid,
  Heart,
  Wand2,
  Camera,
  Gift,
};

export function ServicesSection({ services }: { services: ServiceItem[] }) {
  const scrollToPricelist = () => {
    const el = document.getElementById('pricelist');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-blue-soft text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Services Catalog
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Creative Services Made with Care
          </h2>
          <p className="mt-3 text-bunny-muted text-sm sm:text-base">
            Pilih layanan sesuai kebutuhan brand atau proyek personal Anda.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon =
              ICON_MAP[service.icon_name as keyof typeof ICON_MAP] ?? Sparkles;
            const themeClass =
              service.color_theme === 'pink'
                ? 'bg-bunny-pink-soft/80 border-bunny-pink/70'
                : service.color_theme === 'lavender'
                ? 'bg-bunny-lavender/65 border-bunny-lavender'
                : 'bg-bunny-blue-soft/80 border-bunny-blue/80';

            const iconBg =
              service.color_theme === 'pink'
                ? 'bg-white text-bunny-pink-deep'
                : service.color_theme === 'lavender'
                ? 'bg-white text-purple-400'
                : 'bg-white text-bunny-blue-deep';

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={cn(
                  'rounded-3xl border p-6 flex flex-col justify-between shadow-card hover:shadow-pastel hover:-translate-y-1 transition-all duration-300',
                  themeClass
                )}
              >
                <div>
                  <div
                    className={cn(
                      'w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm mb-5',
                      iconBg
                    )}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-heading font-bold text-xl text-bunny-charcoal">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-bunny-muted leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-bunny-charcoal">
                        <Check className="w-4 h-4 text-bunny-pink-deep shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/80">
                  <p className="text-xs font-semibold uppercase tracking-wider text-bunny-muted">
                    Starting from
                  </p>
                  <p className="font-heading font-bold text-lg text-bunny-charcoal mt-0.5">
                    {service.starting_price}
                  </p>
                  <button
                    type="button"
                    onClick={scrollToPricelist}
                    className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white text-bunny-charcoal font-heading font-semibold text-sm shadow-sm hover:bg-bunny-charcoal hover:text-white transition-colors"
                  >
                    <span>See Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

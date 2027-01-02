'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronDown,
  Clock,
  RefreshCw,
  Star,
  Zap,
  Info,
  MessageCircle,
  Table2,
} from 'lucide-react';
import type { PricingAddon, PricingPackage, SiteSettings } from '@/types/database';
import { buildWhatsAppUrl, cn } from '@/lib/utils';

interface PricelistSectionProps {
  packages: PricingPackage[];
  addons: PricingAddon[];
  settings: SiteSettings;
}

export function PricelistSection({ packages, addons, settings }: PricelistSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showCompare, setShowCompare] = useState(false);

  const toggleExpand = (id: string) =>
    setExpandedId((prev) => (prev === id ? null : id));

  return (
    <section id="pricelist" className="py-20 sm:py-24 bg-bunny-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-pink-soft border border-bunny-pink/60 text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Pricelist &amp; Packages
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Clear Packages for Every Idea
          </h2>
          <p className="mt-3 text-bunny-muted text-sm sm:text-base">
            Seluruh nominal harga saat ini menggunakan placeholder dan dapat diperbarui kapan saja melalui Admin Dashboard.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, idx) => {
            const isPopular = pkg.is_popular;
            const isExpanded = expandedId === pkg.id;
            const orderUrl = buildWhatsAppUrl(
              settings.whatsapp_number,
              `Halo ${settings.brand_name}! Saya tertarik memesan ${pkg.tier} (${pkg.name}). Boleh info detail slotnya?`
            );

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={cn(
                  'relative rounded-4xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300',
                  isPopular
                    ? 'bg-gradient-to-b from-white via-bunny-pink-soft/55 to-white border-2 border-bunny-pink shadow-pastel-lg lg:-translate-y-2'
                    : 'bg-white border border-bunny-blue/45 shadow-card hover:shadow-pastel'
                )}
              >
                {isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-bunny-pink-deep to-bunny-blue-deep text-white text-xs font-heading font-semibold shadow-sm whitespace-nowrap">
                    <Star className="w-3.5 h-3.5 fill-white" />
                    <span>Most Popular</span>
                  </span>
                )}

                <div>
                  <span
                    className={cn(
                      'inline-block px-3 py-1 rounded-full text-xs font-heading font-semibold mb-3',
                      pkg.color_theme === 'pink'
                        ? 'bg-bunny-pink-soft text-bunny-pink-deep'
                        : pkg.color_theme === 'lavender'
                        ? 'bg-bunny-lavender text-bunny-charcoal'
                        : 'bg-bunny-blue-soft text-bunny-charcoal'
                    )}
                  >
                    {pkg.tier}
                  </span>

                  <h3 className="font-heading font-bold text-2xl text-bunny-charcoal">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-bunny-muted leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="my-6 py-4 px-5 rounded-3xl bg-bunny-cream border border-bunny-blue/25">
                    <p className="font-heading font-bold text-2xl sm:text-[26px] text-bunny-charcoal break-words">
                      {pkg.price}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    <div className="rounded-2xl bg-bunny-blue-soft/60 px-3 py-2.5">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-bunny-muted">
                        <Clock className="w-3.5 h-3.5 text-bunny-blue-deep" />
                        <span>Estimasi</span>
                      </div>
                      <p className="text-xs font-bold text-bunny-charcoal mt-0.5 break-words">
                        {pkg.estimated_time}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-bunny-pink-soft/70 px-3 py-2.5">
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-bunny-muted">
                        <RefreshCw className="w-3.5 h-3.5 text-bunny-pink-deep" />
                        <span>Revisi</span>
                      </div>
                      <p className="text-xs font-bold text-bunny-charcoal mt-0.5 break-words">
                        {pkg.revisions_included}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-bunny-charcoal"
                      >
                        <span className="w-5 h-5 rounded-full bg-bunny-blue-soft flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-bunny-charcoal" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable Terms & Details */}
                  <div className="mt-5 pt-4 border-t border-bunny-blue/25">
                    <button
                      type="button"
                      onClick={() => toggleExpand(pkg.id)}
                      className="w-full flex items-center justify-between text-xs font-heading font-semibold text-bunny-muted hover:text-bunny-charcoal transition-colors"
                      aria-expanded={isExpanded}
                    >
                      <span>Ketentuan &amp; Detail Paket</span>
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform duration-200',
                          isExpanded && 'rotate-180'
                        )}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 text-xs text-bunny-muted leading-relaxed">
                            {pkg.terms}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <a
                  href={orderUrl}
                  target={orderUrl.startsWith('http') ? '_blank' : undefined}
                  rel={orderUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={cn(
                    'mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-heading font-semibold text-sm transition-all active:scale-95',
                    isPopular
                      ? 'bg-gradient-to-r from-bunny-pink to-bunny-blue text-bunny-charcoal shadow-pastel hover:brightness-105'
                      : 'bg-bunny-charcoal text-white hover:bg-bunny-charcoal/90'
                  )}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order Now</span>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison Pricing Toggle */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-bunny-blue/50 text-bunny-charcoal font-heading font-semibold text-sm shadow-sm hover:bg-bunny-blue-soft/60 transition-colors"
          >
            <Table2 className="w-4 h-4 text-bunny-blue-deep" />
            <span>{showCompare ? 'Sembunyikan Perbandingan Paket' : 'Bandingkan Semua Paket'}</span>
          </button>

          <AnimatePresence>
            {showCompare && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="mt-6 overflow-x-auto rounded-3xl bg-white border border-bunny-blue/35 shadow-card"
              >
                <table className="w-full min-w-[600px] text-left border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-bunny-blue-soft to-bunny-pink-soft">
                      <th className="p-4 font-heading font-semibold text-sm text-bunny-charcoal">Fitur</th>
                      {packages.map((p) => (
                        <th key={p.id} className="p-4 font-heading font-semibold text-sm text-bunny-charcoal">
                          {p.tier}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-bunny-blue/20 text-sm">
                    <tr>
                      <td className="p-4 font-semibold text-bunny-muted">Harga</td>
                      {packages.map((p) => (
                        <td key={p.id} className="p-4 font-bold text-bunny-charcoal">{p.price}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-bunny-muted">Estimasi Pengerjaan</td>
                      {packages.map((p) => (
                        <td key={p.id} className="p-4 text-bunny-charcoal">{p.estimated_time}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-bunny-muted">Revisi Termasuk</td>
                      {packages.map((p) => (
                        <td key={p.id} className="p-4 text-bunny-charcoal">{p.revisions_included}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-bunny-muted">Jumlah Fasilitas</td>
                      {packages.map((p) => (
                        <td key={p.id} className="p-4 text-bunny-charcoal">{p.features.length} item</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Add-on Services & Notes */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add-ons */}
          <div className="lg:col-span-7 rounded-4xl bg-white border border-bunny-blue/35 p-6 sm:p-8 shadow-card">
            <h3 className="font-heading font-bold text-xl text-bunny-charcoal mb-4">
              Add-On Services
            </h3>
            <div className="divide-y divide-bunny-blue/20">
              {addons.map((addon) => (
                <div
                  key={addon.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-heading font-semibold text-bunny-charcoal">
                      {addon.name}
                    </p>
                    <p className="text-xs sm:text-sm text-bunny-muted">{addon.description}</p>
                  </div>
                  <span className="shrink-0 inline-block px-3.5 py-1 rounded-full bg-bunny-pink-soft text-bunny-charcoal font-heading font-semibold text-xs sm:text-sm">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Extra Revision, Rush Order & Notes */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-3xl bg-bunny-blue-soft/75 border border-bunny-blue p-5">
              <div className="flex items-center gap-2 font-heading font-bold text-base text-bunny-charcoal mb-1.5">
                <RefreshCw className="w-4 h-4 text-bunny-blue-deep" />
                <span>Extra Revision</span>
              </div>
              <p className="text-sm font-semibold text-bunny-charcoal">
                {settings.extra_revision_price}
              </p>
            </div>

            <div className="rounded-3xl bg-bunny-pink-soft/80 border border-bunny-pink p-5">
              <div className="flex items-center gap-2 font-heading font-bold text-base text-bunny-charcoal mb-1.5">
                <Zap className="w-4 h-4 text-bunny-pink-deep" />
                <span>Rush Order Information</span>
              </div>
              <p className="text-sm text-bunny-muted leading-relaxed">
                {settings.rush_order_info}
              </p>
            </div>

            <div className="rounded-3xl bg-bunny-lavender/65 border border-bunny-lavender p-5">
              <div className="flex items-center gap-2 font-heading font-bold text-base text-bunny-charcoal mb-1.5">
                <Info className="w-4 h-4 text-bunny-charcoal" />
                <span>Important Notes</span>
              </div>
              <p className="text-sm text-bunny-muted leading-relaxed">
                {settings.important_notes}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

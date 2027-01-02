'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BunnyMascot, type BunnyPose } from '@/components/bunny/BunnyMascot';
import type { SiteSettings } from '@/types/database';
import { buildWhatsAppUrl } from '@/lib/utils';

const STEPS: { num: string; title: string; desc: string; pose: BunnyPose; bg: string }[] = [
  {
    num: '01',
    title: 'Choose Your Service',
    desc: 'Telusuri katalog layanan untuk menemukan jenis desain atau ilustrasi yang paling pas.',
    pose: 'waving',
    bg: 'bg-bunny-blue-soft/75 border-bunny-blue/70',
  },
  {
    num: '02',
    title: 'Select Your Package',
    desc: 'Pilih paket Basic, Standard, atau Premium beserta add-on tambahan jika dibutuhkan.',
    pose: 'sitting',
    bg: 'bg-bunny-pink-soft/80 border-bunny-pink/70',
  },
  {
    num: '03',
    title: 'Submit Your Order',
    desc: 'Kirimkan brief dan referensi visual Anda melalui WhatsApp atau form kontak.',
    pose: 'heart',
    bg: 'bg-bunny-lavender/65 border-bunny-lavender',
  },
  {
    num: '04',
    title: 'Wait for Confirmation',
    desc: 'Creator akan mengonfirmasi ketersediaan slot, jadwal pengerjaan, dan instruksi awal.',
    pose: 'jumping',
    bg: 'bg-bunny-blue-soft/75 border-bunny-blue/70',
  },
];

export function HowToOrderSection({ settings }: { settings: SiteSettings }) {
  const orderUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Halo ${settings.brand_name}! Saya ingin mulai memesan proyek kreatif.`
  );

  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-blue-soft text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            How to Order
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Four Easy Steps to Start Creating
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`rounded-3xl border p-6 text-center flex flex-col items-center shadow-card hover:shadow-pastel transition-all ${step.bg}`}
            >
              <span className="px-3 py-1 rounded-full bg-white text-bunny-charcoal font-heading font-bold text-xs shadow-sm mb-3">
                Step {step.num}
              </span>
              <BunnyMascot pose={step.pose} size={108} animate={false} />
              <h3 className="mt-3 font-heading font-bold text-lg text-bunny-charcoal">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-bunny-muted leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={orderUrl}
            target={orderUrl.startsWith('http') ? '_blank' : undefined}
            rel={orderUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-bunny-pink to-bunny-blue text-bunny-charcoal font-heading font-semibold text-base shadow-pastel hover:brightness-105 active:scale-95 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Start Order via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}

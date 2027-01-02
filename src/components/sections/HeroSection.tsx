'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Tag } from 'lucide-react';
import { BunnyMascot } from '@/components/bunny/BunnyMascot';
import { FloatingDecorations } from '@/components/bunny/BunnyDecorations';
import type { SiteSettings } from '@/types/database';

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
    setTilt({ x, y });
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 bg-pastel-hero overflow-hidden"
    >
      <FloatingDecorations />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-bunny-pink/60 shadow-sm text-sm font-semibold text-bunny-charcoal mb-5">
              <Sparkles className="w-4 h-4 text-bunny-pink-deep" />
              <span>{settings.brand_name}</span>
              <span className="text-bunny-blue-deep">•</span>
              <span className="text-bunny-muted font-medium">{settings.tagline}</span>
            </span>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] leading-[1.12] tracking-tight text-bunny-charcoal">
              {settings.hero_headline}
            </h1>

            <p className="mt-4 font-accent text-2xl sm:text-3xl text-bunny-pink-deep">
              {settings.hero_subheadline}
            </p>

            <p className="mt-4 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-bunny-muted leading-relaxed">
              {settings.hero_description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => handleScrollTo('portfolio')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-bunny-charcoal text-white font-heading font-semibold text-base shadow-pastel hover:bg-bunny-charcoal/90 hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <span>Explore Portfolio</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo('pricelist')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-bunny-pink text-bunny-charcoal font-heading font-semibold text-base shadow-sm hover:bg-bunny-pink-soft hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <Tag className="w-4 h-4 text-bunny-pink-deep" />
                <span>View Pricelist</span>
              </button>
            </div>
          </motion.div>

          {/* Bunny Mascot Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center"
          >
            <motion.div
              animate={{ x: tilt.x, y: tilt.y }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="relative flex items-center justify-center"
            >
              {/* Soft card pedestal */}
              <div className="relative rounded-[2.75rem] bg-white/75 backdrop-blur-md border border-white shadow-pastel-lg p-6 sm:p-8">
                <div className="hidden sm:block">
                  <BunnyMascot pose="waving" size={300} />
                </div>
                <div className="sm:hidden">
                  <BunnyMascot pose="waving" size={220} />
                </div>

                {/* Small floating badge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -left-3 sm:-left-6 px-4 py-2 rounded-2xl bg-bunny-blue-soft border border-bunny-blue shadow-sm text-xs sm:text-sm font-heading font-semibold text-bunny-charcoal"
                >
                  Open for Commissions ✨
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -top-3 -right-2 sm:-right-5 px-3.5 py-1.5 rounded-2xl bg-bunny-pink-soft border border-bunny-pink shadow-sm text-xs font-heading font-semibold text-bunny-charcoal"
                >
                  Pastel Studio ♡
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Smooth wave divider at bottom */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none leading-none">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full h-10 sm:h-16" preserveAspectRatio="none">
          <path
            d="M0 40C240 85 480 0 720 38C960 76 1200 10 1440 42V80H0V40Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}

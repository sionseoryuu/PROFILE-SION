'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';
import { BunnyLogo } from '@/components/bunny/BunnyLogo';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'pricelist', label: 'Pricelist' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ brandName }: { brandName: string }) {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled ? 'glass-nav border-b border-bunny-blue/40 shadow-sm py-2.5' : 'bg-transparent py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Go to top"
        >
          <span className="transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            <BunnyLogo size={38} />
          </span>
          <span className="font-heading font-semibold text-lg sm:text-xl tracking-tight text-bunny-charcoal">
            {brandName}
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/75 backdrop-blur-md px-2 py-1.5 rounded-full border border-bunny-blue/35 shadow-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'relative px-3.5 py-1.5 text-sm font-semibold rounded-full transition-colors',
                  isActive ? 'text-bunny-charcoal' : 'text-bunny-muted hover:text-bunny-charcoal'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-bunny-blue/80 to-bunny-pink/80 -z-10"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-bunny-pink to-bunny-blue text-bunny-charcoal font-heading font-semibold text-sm shadow-pastel hover:brightness-105 active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Let&apos;s Work Together</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 border border-bunny-blue/40 text-bunny-charcoal shadow-sm"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-4 mt-3 p-4 rounded-3xl bg-white/95 backdrop-blur-xl border border-bunny-blue/40 shadow-pastel-lg"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'px-4 py-2.5 rounded-2xl text-sm font-semibold text-left transition-colors',
                    activeId === item.id
                      ? 'bg-gradient-to-r from-bunny-blue/70 to-bunny-pink/70 text-bunny-charcoal'
                      : 'text-bunny-muted hover:bg-bunny-cream'
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-bunny-pink to-bunny-blue text-bunny-charcoal font-heading font-semibold text-sm shadow-pastel"
            >
              <Sparkles className="w-4 h-4" />
              <span>Let&apos;s Work Together</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { ArrowUp, Lock } from 'lucide-react';
import { BunnyLogo } from '@/components/bunny/BunnyLogo';
import type { SiteSettings } from '@/types/database';

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'pricelist', label: 'Pricelist' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ settings }: { settings: SiteSettings }) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-bunny-blue/35 pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-bunny-blue/25">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <BunnyLogo size={42} />
              <span className="font-heading font-bold text-xl text-bunny-charcoal">
                {settings.brand_name}
              </span>
            </div>
            <p className="text-sm text-bunny-muted leading-relaxed max-w-sm">
              {settings.site_description}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-bunny-charcoal mb-4">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {FOOTER_LINKS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => scrollTo(l.id)}
                  className="text-left text-sm text-bunny-muted hover:text-bunny-pink-deep transition-colors"
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-bunny-charcoal mb-4">
              Connect
            </h4>
            <ul className="space-y-2 text-sm text-bunny-muted">
              {settings.email && <li>{settings.email}</li>}
              {settings.instagram_handle && <li>{settings.instagram_handle}</li>}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {settings.social_links?.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-bunny-blue-soft/80 text-xs font-semibold text-bunny-charcoal hover:bg-bunny-pink-soft transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-bunny-muted">
            <span>{settings.copyright_text}</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 hover:text-bunny-charcoal transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-bunny-pink-soft text-bunny-charcoal font-heading font-semibold text-xs hover:bg-bunny-pink transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Instagram,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { BunnyMascot } from '@/components/bunny/BunnyMascot';
import type { PricingPackage, ServiceItem, SiteSettings } from '@/types/database';
import { buildWhatsAppUrl } from '@/lib/utils';

interface ContactSectionProps {
  settings: SiteSettings;
  services: ServiceItem[];
  packages: PricingPackage[];
}

export function ContactSection({ settings, services, packages }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: '',
    package_name: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal mengirim pesan.');
      }
      setStatus('success');
      setFeedback(
        data.saved
          ? 'Pesan Anda berhasil dikirim! Kami akan segera menghubungi Anda kembali.'
          : 'Form berhasil divalidasi! Hubungkan Supabase agar pesan tersimpan langsung di Admin Dashboard.'
      );
      setForm({ name: '', email: '', service: '', package_name: '', message: '' });
    } catch (err) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim pesan.');
    }
  };

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Halo ${settings.brand_name}! Saya punya ide proyek dan ingin berdiskusi lebih lanjut.`
  );

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-gradient-to-b from-bunny-cream via-bunny-blue-soft/45 to-bunny-pink-soft/55"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-white border border-bunny-pink/60 text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Contact
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Have a cute project in mind? Let&apos;s make it happen!
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-4xl bg-white/90 border border-bunny-blue/40 p-6 sm:p-7 shadow-pastel">
              <div className="flex items-center gap-4 mb-5">
                <BunnyMascot pose="heart" size={84} animate={false} />
                <div>
                  <h3 className="font-heading font-bold text-xl text-bunny-charcoal">
                    Let&apos;s Chat!
                  </h3>
                  <p className="text-sm text-bunny-muted">
                    Pilih platform favorit Anda untuk berdiskusi cepat.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={waUrl}
                  target={waUrl.startsWith('http') ? '_blank' : undefined}
                  rel={waUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center justify-between p-4 rounded-2xl bg-bunny-blue-soft/75 hover:bg-bunny-blue-soft transition-colors"
                >
                  <span className="flex items-center gap-3 font-semibold text-bunny-charcoal text-sm">
                    <MessageCircle className="w-5 h-5 text-bunny-blue-deep" />
                    <span>
                      WhatsApp{' '}
                      {settings.whatsapp_number
                        ? `(${settings.whatsapp_number})`
                        : '(Atur di Admin)'}
                    </span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-bunny-muted" />
                </a>

                <a
                  href={`https://instagram.com/${settings.instagram_handle.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-bunny-pink-soft/85 hover:bg-bunny-pink-soft transition-colors"
                >
                  <span className="flex items-center gap-3 font-semibold text-bunny-charcoal text-sm">
                    <Instagram className="w-5 h-5 text-bunny-pink-deep" />
                    <span>{settings.instagram_handle || '@instagram'}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-bunny-muted" />
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center justify-between p-4 rounded-2xl bg-bunny-lavender/65 hover:bg-bunny-lavender transition-colors"
                >
                  <span className="flex items-center gap-3 font-semibold text-bunny-charcoal text-sm break-all">
                    <Mail className="w-5 h-5 text-bunny-charcoal shrink-0" />
                    <span>{settings.email || 'hello@example.com'}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-bunny-muted shrink-0" />
                </a>
              </div>

              {settings.social_links && settings.social_links.length > 0 && (
                <div className="mt-5 pt-4 border-t border-bunny-blue/25 flex flex-wrap gap-2">
                  {settings.social_links.map((s) => (
                    <a
                      key={s.label}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-full bg-bunny-cream border border-bunny-blue/40 text-xs font-semibold text-bunny-charcoal hover:bg-bunny-pink-soft transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-4xl bg-white border border-bunny-pink/45 p-6 sm:p-8 shadow-pastel space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nama Anda"
                  className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
                />
              </div>
              <div>
                <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="nama@email.com"
                  className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
                  Layanan yang Diminati
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
                >
                  <option value="">Pilih layanan...</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
                  Paket Pilihan
                </label>
                <select
                  value={form.package_name}
                  onChange={(e) => setForm({ ...form, package_name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
                >
                  <option value="">Pilih paket...</option>
                  {packages.map((p) => (
                    <option key={p.id} value={`${p.tier} - ${p.name}`}>
                      {p.tier} ({p.name})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1.5">
                Ceritakan Proyek Anda *
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Ceritakan konsep, kebutuhan desain, atau referensi yang Anda bayangkan..."
                className="w-full px-4 py-3 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink resize-none"
              />
            </div>

            {feedback && (
              <div
                className={`p-3.5 rounded-2xl text-sm flex items-start gap-2 ${
                  status === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-bunny-charcoal text-white font-heading font-semibold text-sm sm:text-base shadow-pastel hover:bg-bunny-charcoal/90 active:scale-[0.99] transition-all disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              <span>{status === 'submitting' ? 'Mengirim...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

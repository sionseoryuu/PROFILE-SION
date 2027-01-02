'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, CheckCircle2, Eye } from 'lucide-react';
import { BunnyMascot } from '@/components/bunny/BunnyMascot';
import type { PortfolioCategory, PortfolioProject } from '@/types/database';
import { cn } from '@/lib/utils';

interface PortfolioSectionProps {
  categories: PortfolioCategory[];
  projects: PortfolioProject[];
}

export function PortfolioSection({ categories, projects }: PortfolioSectionProps) {
  const [activeSlug, setActiveSlug] = useState<string>('all');
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  const filtered =
    activeSlug === 'all'
      ? projects
      : projects.filter((p) => p.category_slug === activeSlug);

  const getCategoryLabel = (slug: string) =>
    categories.find((c) => c.slug === slug)?.name ?? slug;

  const placeholderBg = (idx: number) => {
    const styles = [
      'from-bunny-blue-soft to-bunny-lavender',
      'from-bunny-pink-soft to-bunny-blue-soft',
      'from-bunny-lavender to-bunny-pink-soft',
      'from-bunny-blue/40 to-bunny-pink/40',
    ];
    return styles[idx % styles.length];
  };

  return (
    <section id="portfolio" className="py-20 sm:py-24 bg-bunny-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-pink-soft border border-bunny-pink/60 text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            Portfolio Showcase
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Selected Works &amp; Pastel Creations
          </h2>
          <p className="mt-3 text-bunny-muted text-sm sm:text-base">
            Klik setiap karya untuk melihat detail proyek. Seluruh gambar dan deskripsi dapat dikelola dari Admin Dashboard.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          <button
            type="button"
            onClick={() => setActiveSlug('all')}
            className={cn(
              'px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all',
              activeSlug === 'all'
                ? 'bg-bunny-charcoal text-white shadow-pastel'
                : 'bg-white border border-bunny-blue/40 text-bunny-muted hover:text-bunny-charcoal hover:border-bunny-pink'
            )}
          >
            All Works
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveSlug(cat.slug)}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all',
                activeSlug === cat.slug
                  ? 'bg-gradient-to-r from-bunny-pink to-bunny-blue text-bunny-charcoal shadow-pastel'
                  : 'bg-white border border-bunny-blue/40 text-bunny-muted hover:text-bunny-charcoal hover:border-bunny-pink'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Masonry-style Responsive Grid */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelected(project)}
                className="break-inside-avoid group cursor-pointer pastel-card overflow-hidden"
              >
                <div
                  className={cn(
                    'relative w-full overflow-hidden bg-gradient-to-br flex items-center justify-center',
                    placeholderBg(idx),
                    idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-square'
                  )}
                >
                  {project.thumbnail_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 p-6">
                      <BunnyMascot
                        pose={idx % 3 === 0 ? 'heart' : idx % 3 === 1 ? 'jumping' : 'sitting'}
                        size={112}
                        animate={false}
                      />
                      <span className="text-xs font-semibold text-bunny-muted/90 bg-white/75 px-3 py-1 rounded-full">
                        Placeholder Image
                      </span>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-bunny-charcoal/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-bunny-charcoal font-heading font-semibold text-xs shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Lihat Detail</span>
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-bunny-blue-soft text-bunny-charcoal text-xs font-semibold mb-2.5">
                    {getCategoryLabel(project.category_slug)}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-bunny-charcoal group-hover:text-bunny-pink-deep transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-bunny-muted leading-relaxed">
                    {project.short_description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <BunnyMascot pose="sleeping" size={120} />
            <p className="mt-3 text-bunny-muted font-semibold">
              Belum ada proyek pada kategori ini.
            </p>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] bg-bunny-charcoal/50 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-4xl bg-white shadow-pastel-lg border border-bunny-blue/40"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-bunny-blue/40 flex items-center justify-center text-bunny-charcoal shadow-sm hover:bg-bunny-pink-soft transition-colors"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full aspect-[16/10] bg-gradient-to-br from-bunny-blue-soft via-bunny-lavender to-bunny-pink-soft flex items-center justify-center overflow-hidden">
                {selected.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selected.thumbnail_url}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <BunnyMascot pose="heart" size={160} />
                )}
              </div>

              <div className="p-6 sm:p-8">
                <span className="inline-block px-3.5 py-1 rounded-full bg-bunny-pink-soft text-bunny-pink-deep text-xs font-heading font-semibold mb-3">
                  {getCategoryLabel(selected.category_slug)}
                </span>
                <h3
                  id="portfolio-modal-title"
                  className="font-heading font-bold text-2xl sm:text-3xl text-bunny-charcoal"
                >
                  {selected.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-4 text-xs sm:text-sm text-bunny-muted">
                  {selected.client_name && (
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-4 h-4 text-bunny-blue-deep" />
                      {selected.client_name}
                    </span>
                  )}
                  {selected.project_year && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-bunny-pink-deep" />
                      {selected.project_year}
                    </span>
                  )}
                </div>

                <p className="mt-5 text-bunny-muted leading-relaxed text-[15px]">
                  {selected.full_description || selected.short_description}
                </p>

                {selected.deliverables && selected.deliverables.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-bunny-blue/30">
                    <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-bunny-charcoal mb-3">
                      Project Deliverables
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selected.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-bunny-charcoal"
                        >
                          <CheckCircle2 className="w-4 h-4 text-bunny-pink-deep shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

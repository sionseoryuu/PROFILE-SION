"use client";
import { useEffect, useRef, useState } from "react";
import type { Item } from "@/lib/content";

export default function ArtworkGallery({ items }: { items: Item[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [morphKey, setMorphKey] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const total = items.length;
  const current = items[activeIndex];

  const goTo = (nextIdx: number, dir?: "next" | "prev") => {
    if (total <= 1) return;
    const wrapped = (nextIdx + total) % total;
    const inferredDir = dir ?? (wrapped >= activeIndex ? "next" : "prev");
    setDirection(inferredDir);
    setActiveIndex(wrapped);
    setMorphKey((k) => k + 1);
  };

  const step = (delta: number) => {
    goTo(activeIndex + delta, delta > 0 ? "next" : "prev");
  };

  // Auto-center active thumbnail in filmstrip
  useEffect(() => {
    const strip = filmstripRef.current;
    if (!strip) return;
    const activeBtn = strip.querySelector<HTMLButtonElement>(`[data-idx="${activeIndex}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeIndex]);

  const openLightbox = () => {
    setLightboxOpen(true);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxOpen(false);
  };

  if (!current) {
    return (
      <div className="empty-archive ornamental-card">
        <span className="rune" aria-hidden="true">◇</span>
        <p>Official artworks will appear here soon.</p>
      </div>
    );
  }

  return (
    <div
      className="rpg-memory-stage"
      tabIndex={0}
      aria-label="Interactive Memory Gallery — slide left or right"
      onKeyDown={(e) => {
        if (lightboxOpen) return;
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      {/* Antique Wooden Desk Backdrop */}
      <div className="memory-desk-bg" aria-hidden="true">
        <img src="/images/rpg-journal-bg.jpg" alt="" loading="lazy" />
        <div className="memory-desk-overlay" />
      </div>

      {/* Main Slide-Only Morphing Carousel */}
      <div
        className="memory-carousel"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const diff = endX - touchStartX.current;
          if (diff > 45) step(-1);
          else if (diff < -45) step(1);
          touchStartX.current = null;
        }}
      >
        <button
          type="button"
          className="memory-arrow prev"
          onClick={() => step(-1)}
          aria-label="Previous memory"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className="memory-showcase-wrap">
          <div className="memory-orb-ring" aria-hidden="true" />
          <div
            key={morphKey}
            className={`memory-showcase-card ${direction === "next" ? "morph-next" : "morph-prev"}`}
          >
            <button
              type="button"
              className="memory-frame-btn"
              onClick={openLightbox}
              aria-label={`Inspect ${current.title} full size`}
            >
              <img
                src={current.image_url}
                alt={current.alt_text ?? current.title ?? "Sion Seoryu artwork"}
              />
              <span className="memory-inspect-badge" aria-hidden="true">
                Open Full ◇
              </span>
            </button>

            <div className="memory-caption-bar">
              <div className="memory-caption-text">
                <span className="meta">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  {current.category ? ` · ${current.category}` : ""}
                </span>
                <h3>{current.title}</h3>
                {current.description && <p>{current.description}</p>}
              </div>
              <div className="memory-seal" aria-hidden="true">✦</div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="memory-arrow next"
          onClick={() => step(1)}
          aria-label="Next memory"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      {/* Horizontal Filmstrip Navigator (Slide Left / Right) */}
      <div className="memory-filmstrip-wrap">
        <div className="memory-filmstrip" ref={filmstripRef} role="tablist" aria-label="Artwork filmstrip">
          {items.map((art, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={art.id ?? art.image_url}
                data-idx={i}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filmstrip-item ${isActive ? "is-active" : ""}`}
                onClick={() => goTo(i)}
              >
                <img
                  src={art.image_url}
                  alt={art.alt_text ?? art.title ?? `Artwork ${i + 1}`}
                  loading="lazy"
                />
                <span className="filmstrip-label">{art.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-label="Artwork Lightbox"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
          if (e.key === "Escape") closeLightbox();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        onClose={() => setLightboxOpen(false)}
      >
        <div className="lightbox-inner">
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            ×
          </button>
          <div className="lightbox-img-wrap">
            <img
              key={`lb-${morphKey}`}
              className={direction === "next" ? "morph-next" : "morph-prev"}
              src={current.image_url}
              alt={current.alt_text ?? current.title ?? "Artwork"}
            />
          </div>
          <div className="lightbox-meta">
            <div>
              {current.category && <span className="meta">{current.category}</span>}
              <h3>{current.title}</h3>
              {current.description && <p>{current.description}</p>}
            </div>
            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)} aria-label="Previous artwork">
                ‹ Prev
              </button>
              <span className="meta">
                {activeIndex + 1} / {total}
              </span>
              <button type="button" onClick={() => step(1)} aria-label="Next artwork">
                Next ›
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}

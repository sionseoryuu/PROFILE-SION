"use client";
import { useMemo, useRef, useState } from "react";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import type { Item } from "@/lib/content";

export default function ArtworkGallery({ items }: { items: Item[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const images = useMemo(
    () =>
      items.map((art) => ({
        src: String(art.image_url),
        alt: String(art.alt_text ?? art.title ?? "Sion Seoryu artwork"),
      })),
    [items]
  );

  const total = items.length;
  const current = items[activeIndex];

  const step = (delta: number) => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const openLightbox = (idx = activeIndex) => {
    setActiveIndex(idx);
    setLightboxOpen(true);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxOpen(false);
  };

  if (total === 0) {
    return (
      <div className="empty-archive ornamental-card">
        <span className="rune" aria-hidden="true">◇</span>
        <p>Official artworks will appear here soon.</p>
      </div>
    );
  }

  return (
    <div className="rpg-curved-gallery-wrap">
      {/* Curved 3D Cylinder Photo Frame (TiltedGridHero) */}
      <TiltedGridHero
        images={images}
        speed={4.5}
        tileHeight={42}
        aspectRatio={4 / 3}
        gap={7}
        axis={52}
        curve={78}
        fade={14}
        className="rpg-tilted-frame"
      >
        <div
          className="rpg-tilted-bg"
          aria-hidden="true"
          style={{ backgroundImage: "url(/images/rpg-journal-bg.jpg)" }}
        />
        <div className="rpg-tilted-vignette" aria-hidden="true" />

        <div className="rpg-tilted-overlay">
          <div className="tilted-top-copy">
            <span className="meta">◆ Interactive 3D Memory Reel ◆</span>
            <p className="tilted-lead">
              Every frame curves through Sion&apos;s archive — brought into focus at the center.
            </p>
          </div>

          <div className="tilted-bottom-bar">
            <button
              type="button"
              className="btn-rpg solid sm morph-btn"
              onClick={() => openLightbox(activeIndex)}
            >
              Inspect Full Artwork ◇
            </button>
          </div>
        </div>
      </TiltedGridHero>

      {/* Subtle Quick Selector Pills beneath the 3D cylinder */}
      <div className="curved-selector-row" role="tablist" aria-label="Select artwork to inspect">
        {items.map((art, i) => (
          <button
            key={art.id ?? art.image_url}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            className={`filter-pill ${i === activeIndex ? "is-active" : ""}`}
            onClick={() => openLightbox(i)}
          >
            {String(i + 1).padStart(2, "0")} · {art.title}
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox with keyboard & swipe support */}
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
        onClose={() => setLightboxOpen(false)}
      >
        {current && lightboxOpen && (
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
                key={current.id ?? current.image_url}
                className="morph-next"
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
        )}
      </dialog>
    </div>
  );
}

"use client";
import { useMemo, useRef, useState } from "react";
import { TiltedGridHero } from "@/components/ui/tilted-grid-hero";
import { normalizeImageUrl, type Item } from "@/lib/content";

export default function ArtworkGallery({ items }: { items: Item[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const normalizedItems = useMemo(
    () =>
      items.map((art) => ({
        ...art,
        image_url: normalizeImageUrl(art.image_url) ?? String(art.image_url ?? ""),
      })),
    [items]
  );

  const images = useMemo(
    () =>
      normalizedItems.map((art) => ({
        src: String(art.image_url),
        alt: String(art.alt_text ?? art.title ?? "Sion Seoryu artwork"),
      })),
    [normalizedItems]
  );

  const total = normalizedItems.length;
  const current = normalizedItems[activeIndex];

  const step = (delta: number) => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  const openLightbox = (idx: number) => {
    setActiveIndex(idx);
    setLightboxOpen(true);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setLightboxOpen(false);
  };

  if (total === 0) return null;

  return (
    <div className="rpg-curved-gallery-bleed">
      <TiltedGridHero
        images={images}
        speed={4.5}
        tileHeight={56}
        aspectRatio={4 / 3}
        gap={6}
        axis={50}
        curve={78}
        fade={10}
        onImageClick={openLightbox}
        className="rpg-tilted-clean"
      />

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
                onError={(e) => {
                  const im = e.currentTarget;
                  if (im.dataset.webpRetried) return;
                  const match = (im.getAttribute("src") ?? "").match(/^(\/images\/[^/?#]+)\.(png|jpe?g)([?#].*)?$/i);
                  if (match) {
                    im.dataset.webpRetried = "1";
                    im.src = `${match[1].toLowerCase()}.webp${match[3] ?? ""}`;
                  }
                }}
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

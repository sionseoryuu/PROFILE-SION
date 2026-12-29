"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Item } from "@/lib/content";

export default function ArtworkGallery({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    items.forEach((it) => {
      if (it.category) set.add(String(it.category));
    });
    return Array.from(set);
  }, [items]);

  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((it) => String(it.category) === filter)),
    [items, filter]
  );

  const openLightbox = (idx: number) => {
    setActiveIndex(idx);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
    setActiveIndex(null);
  };

  const step = (delta: number) => {
    if (filtered.length === 0) return;
    setActiveIndex((prev) => {
      if (prev === null) return 0;
      return (prev + delta + filtered.length) % filtered.length;
    });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setActiveIndex(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const current = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div className="gallery-module">
      {categories.length > 2 && (
        <div className="filter-pills" role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-pill ${filter === cat ? "is-active" : ""}`}
              onClick={() => {
                setFilter(cat);
                setActiveIndex(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-grid">
        {filtered.map((art, i) => {
          const isWide = i === 0 && filter === "All" && String(art.image_url).includes("banner");
          return (
            <button
              key={art.id ?? art.image_url}
              type="button"
              className={`gallery-card ${isWide ? "is-wide" : ""}`}
              onClick={() => openLightbox(i)}
              aria-label={`View artwork: ${art.title}`}
            >
              <div className="gallery-media">
                <img
                  src={art.image_url}
                  alt={art.alt_text ?? art.title ?? "Sion artwork"}
                  loading="lazy"
                />
                <span className="gallery-zoom-hint" aria-hidden="true">
                  Inspect ◇
                </span>
              </div>
              <div className="gallery-caption">
                {art.category && <span className="meta">{art.category}</span>}
                <h3>{art.title}</h3>
              </div>
            </button>
          );
        })}
      </div>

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
          if (diff > 50) step(-1);
          else if (diff < -50) step(1);
          touchStartX.current = null;
        }}
      >
        {current && (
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
                  {(activeIndex ?? 0) + 1} / {filtered.length}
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

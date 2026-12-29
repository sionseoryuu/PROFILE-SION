"use client";
import { useRef, useState } from "react";
import type { Item } from "@/lib/content";

const STATUS_LABELS: Record<string, string> = {
  available: "Available",
  preorder: "Preorder",
  sold_out: "Sold Out",
  coming_soon: "Coming Soon",
};

function safeExternal(u?: string | null) {
  return u && u.startsWith("https://") ? u : undefined;
}

export default function ProductShowcase({ items }: { items: Item[] }) {
  const [selected, setSelected] = useState<Item | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDetail = (item: Item) => {
    setSelected(item);
    dialogRef.current?.showModal();
  };

  const closeDetail = () => {
    dialogRef.current?.close();
    setSelected(null);
  };

  if (items.length === 0) {
    return (
      <div className="empty-archive">
        <span className="rune" aria-hidden="true">◇</span>
        <p>The first treasures are still being crafted. Check back soon.</p>
      </div>
    );
  }

  return (
    <>
      <div className="product-grid">
        {items.map((item) => {
          const statusKey = String(item.status ?? "coming_soon").toLowerCase();
          const statusLabel = STATUS_LABELS[statusKey] ?? statusKey.replace("_", " ");
          const orderUrl = safeExternal(item.purchase_url);
          const priceText =
            item.price != null ? `Rp ${Number(item.price).toLocaleString("id-ID")}` : null;

          return (
            <article key={item.id} className="product-card ornamental-card">
              <div className="product-media">
                {item.cover_image ? (
                  <img src={item.cover_image} alt={item.name ?? "Merchandise"} loading="lazy" />
                ) : (
                  <div className="product-placeholder" aria-hidden="true">
                    <span>◇</span>
                  </div>
                )}
                <span className={`status-badge status-${statusKey}`}>{statusLabel}</span>
              </div>
              <div className="product-body">
                {item.category && <span className="meta">{item.category}</span>}
                <h3>{item.name}</h3>
                {item.description && <p className="product-desc">{item.description}</p>}
                {priceText && <p className="price-tag">{priceText}</p>}
                <div className="product-actions">
                  <button type="button" className="btn-rpg ghost sm" onClick={() => openDetail(item)}>
                    View Details
                  </button>
                  {orderUrl && statusKey !== "sold_out" && (
                    <a
                      href={orderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-rpg solid sm"
                    >
                      Order Now
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="detail-dialog"
        aria-label="Product details"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDetail();
        }}
      >
        {selected && (
          <div className="detail-inner">
            <button type="button" className="lightbox-close" onClick={closeDetail} aria-label="Close details">
              ×
            </button>
            <div className="detail-grid">
              {selected.cover_image && (
                <div className="detail-media">
                  <img src={selected.cover_image} alt={selected.name ?? "Product"} />
                </div>
              )}
              <div className="detail-copy">
                <span className={`status-badge status-${String(selected.status ?? "coming_soon")}`}>
                  {STATUS_LABELS[String(selected.status ?? "coming_soon")] ?? String(selected.status ?? "")}
                </span>
                {selected.category && <p className="meta">{selected.category}</p>}
                <h3>{selected.name}</h3>
                {selected.price != null && (
                  <p className="price-tag lg">Rp {Number(selected.price).toLocaleString("id-ID")}</p>
                )}
                <p className="detail-desc">
                  {selected.description || "Official collectible from Sion Seoryu's creator archive."}
                </p>
                {safeExternal(selected.purchase_url) ? (
                  <a
                    href={safeExternal(selected.purchase_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-rpg solid"
                  >
                    Order Now ↗
                  </a>
                ) : (
                  <p className="meta">
                    External purchase link is not yet configured. Updates will be announced through official channels.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

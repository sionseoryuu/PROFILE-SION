"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ── interactive curved cylinder row ───────────────────────────────
 * Renders one row of images around the inside of a cylinder using a
 * smooth requestAnimationFrame loop (zero CSS animation-delay glitches).
 * Full desktop & mobile interaction:
 * - Click / tap any card to open the lightbox
 * - Drag / swipe horizontally with smooth inertia
 * - Trackpad / Shift+Wheel horizontal scrolling on desktop
 * - Hover pause on desktop mouse pointers
 * - Prev / Next navigation buttons + ArrowLeft / ArrowRight keys
 * - Automatic .png/.jpg -> .webp fallback for legacy local image URLs
 * ─────────────────────────────────────────────────────────────── */

const SLICES = 16;
const CAMERA = 1.6;
const MAX_WIDTH = 55;
const DRAG_THRESHOLD = 6;

function arc(bend: number) {
  return (CAMERA - 1 + Math.cos(bend)) / (2 * CAMERA * Math.sin(bend));
}

function measure(
  width: number,
  height: number,
  tile: number,
  aspect: number,
  gap: number,
  bend: number,
) {
  const h = Math.min(
    (tile / 100) * height,
    ((MAX_WIDTH / 100) * width) / aspect,
  );
  const radius = width * arc(bend);
  if (!(h > 0) || !(radius > 0))
    return { columns: 2, sweep: 0, unit: 0, limit: 0, pitch: 0 };
  const deg = (rad: number) => (rad * 180) / Math.PI;
  const unit = deg(h / radius);
  const pitch = (aspect + gap / 100) * unit;
  const limit = deg(bend) + (aspect * unit) / 2;
  const columns = Math.min(60, Math.max(2, Math.ceil((2 * limit) / pitch)));
  const round = (n: number) => +n.toFixed(4);
  const sweep = round((columns * pitch) / 2);
  return {
    columns,
    sweep,
    unit: round(unit),
    limit: round(Math.min(sweep, limit)),
    pitch: round(pitch),
  };
}

function wrapMod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function fallbackToWebp(src: string): string | null {
  const match = src.match(/^(\/images\/[^/?#]+)\.(png|jpe?g)([?#].*)?$/i);
  if (!match) return null;
  return `${match[1].toLowerCase()}.webp${match[3] ?? ""}`;
}

export type TiltedGridImage = {
  src: string;
  alt?: string;
};

export type TiltedGridHeroProps = {
  images: TiltedGridImage[];
  speed?: number;
  tileHeight?: number;
  aspectRatio?: number;
  gap?: number;
  axis?: number;
  curve?: number;
  fade?: number;
  onImageClick?: (index: number) => void;
  children?: React.ReactNode;
  className?: string;
};

export function TiltedGridHero({
  images,
  speed = 4,
  tileHeight = 52,
  aspectRatio = 4 / 3,
  gap = 7,
  axis = 50,
  curve = 78,
  fade = 10,
  onImageClick,
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & TiltedGridHeroProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const tileRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const bend = (Math.min(85, Math.max(5, curve)) * Math.PI) / 180;

  const [layout, setLayout] = React.useState<ReturnType<typeof measure> | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  // Motion state held in refs so rAF runs at 60fps without React re-renders
  const offsetRef = React.useRef(0); // in slot units (1.0 = one tile step)
  const velocityRef = React.useRef(0); // slots per second (from drag release / nudge)
  const hoverRef = React.useRef(false);
  const dragRef = React.useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startOffset: number;
    lastX: number;
    lastTime: number;
    pointerId: number | null;
    clickedSlot: number | null;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startOffset: 0,
    lastX: 0,
    lastTime: 0,
    pointerId: null,
    clickedSlot: null,
  });

  // Track which image index each column is currently displaying
  const slotImageIdxRef = React.useRef<number[]>([]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const next = measure(width, height, tileHeight, aspectRatio, gap, bend);
      setLayout((prev) =>
        prev?.columns === next.columns &&
        prev.sweep === next.sweep &&
        prev.unit === next.unit &&
        prev.pitch === next.pitch
          ? prev
          : next,
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [tileHeight, aspectRatio, gap, bend]);

  React.useEffect(() => {
    for (const { src } of images) {
      const img = new Image();
      img.src = src;
    }
  }, [images]);

  const { columns, sweep, unit, limit, pitch } =
    layout ?? measure(1200, 480, tileHeight, aspectRatio, gap, bend);

  const u = (n: number) =>
    `calc(${+n.toFixed(4)} * min(${tileHeight}cqh, ${+(
      MAX_WIDTH / aspectRatio
    ).toFixed(4)}cqw))`;

  const r = 100 * arc(bend);
  const radius = `${+r.toFixed(3)}cqw`;
  const turn = React.useCallback(
    (deg: number) =>
      `translateZ(${radius}) rotateY(${+deg.toFixed(4)}deg) translateZ(-${radius})`,
    [radius],
  );

  const share = aspectRatio / SLICES;
  const imgCount = Math.max(images.length, 1);
  const mask = `linear-gradient(90deg,transparent,#000 ${fade}%,#000 ${
    100 - fade
  }%,transparent)`;

  // Keep rAF cylinder driver in sync with layout & images
  const renderFrame = React.useCallback(() => {
    if (columns <= 0 || sweep <= 0 || pitch <= 0) return;
    const cur = offsetRef.current;

    for (let t = 0; t < columns; t++) {
      const node = tileRefs.current[t];
      if (!node) continue;

      const rawPos = cur + t;
      const wrapped = wrapMod(rawPos, columns);
      const deg = -sweep + (wrapped + 0.5) * pitch;
      const visible = Math.abs(deg) <= limit + 0.5;

      node.style.visibility = visible ? "visible" : "hidden";
      node.style.transform = turn(deg);

      // Compute logical image index based on wrap count so images cycle smoothly both directions
      const lap = Math.floor(rawPos / columns);
      const logicalIdx = lap * columns + (columns - 1 - t);
      const nextImgIdx = wrapMod(logicalIdx, imgCount);

      if (slotImageIdxRef.current[t] !== nextImgIdx) {
        slotImageIdxRef.current[t] = nextImgIdx;
        node.dataset.imgIdx = String(nextImgIdx);
        const target = images[nextImgIdx];
        if (target) {
          const imgs = node.querySelectorAll("img");
          imgs.forEach((im, k) => {
            if (im.getAttribute("src") !== target.src) {
              im.removeAttribute("data-webp-retried");
              im.src = target.src;
            }
            if (k === 0) im.alt = target.alt ?? "";
          });
        }
      }
    }
  }, [columns, sweep, pitch, limit, turn, images, imgCount]);

  React.useEffect(() => {
    slotImageIdxRef.current = [];
    renderFrame();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const autoSpeed = speed > 0 ? 1 / speed : 0; // slots per second

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragRef.current.active) {
        if (Math.abs(velocityRef.current) > 0.004) {
          offsetRef.current += velocityRef.current * dt;
          // Smooth exponential friction after drag/wheel/button nudge
          velocityRef.current *= Math.pow(0.06, dt);
        } else {
          velocityRef.current = 0;
          if (!hoverRef.current && !prefersReduced) {
            offsetRef.current += autoSpeed * dt;
          }
        }
      }

      renderFrame();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, renderFrame]);

  // Attach global pointermove/pointerup so dragging works seamlessly outside container
  // WITHOUT stealing native click events from child tiles via setPointerCapture!
  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active) return;
      if (d.pointerId !== null && e.pointerId !== d.pointerId) return;

      const dx = e.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > DRAG_THRESHOLD) {
        d.moved = true;
        setIsDragging(true);
      }

      if (d.moved) {
        const containerW = ref.current?.clientWidth || 1000;
        const pxPerSlot = Math.max(140, Math.min(340, containerW / Math.max(columns * 0.55, 1.8)));
        const nextOffset = d.startOffset + dx / pxPerSlot;

        const now = performance.now();
        const dt = Math.max(0.008, (now - d.lastTime) / 1000);
        const instantVel = ((e.clientX - d.lastX) / pxPerSlot) / dt;
        velocityRef.current = velocityRef.current * 0.4 + instantVel * 0.6;
        d.lastX = e.clientX;
        d.lastTime = now;

        offsetRef.current = nextOffset;
        renderFrame();
      }
    };

    const onUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active) return;
      if (d.pointerId !== null && e.pointerId !== d.pointerId) return;

      const wasClick = !d.moved;
      const clickedIdx = d.clickedSlot;

      d.active = false;
      d.pointerId = null;
      d.clickedSlot = null;
      setIsDragging(false);

      if (wasClick) {
        velocityRef.current = 0;
        if (clickedIdx !== null && onImageClick) {
          onImageClick(clickedIdx);
        }
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [columns, onImageClick, renderFrame]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore right-click or clicks on the prev/next control buttons
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("[data-tgh-nav]")) return;

    const tileEl = target?.closest("[data-img-idx]") as HTMLElement | null;
    const idxAttr = tileEl?.dataset.imgIdx;
    const clickedSlot = idxAttr !== undefined ? Number(idxAttr) : null;

    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startOffset: offsetRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
      pointerId: e.pointerId,
      clickedSlot: Number.isFinite(clickedSlot) ? clickedSlot : null,
    };
    velocityRef.current = 0;
  };

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      // Support trackpad horizontal swipe and Shift + Mouse Wheel on desktop
      const horizontalDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;
      if (Math.abs(horizontalDelta) < 1) return;
      e.preventDefault();
      offsetRef.current -= horizontalDelta / 260;
      velocityRef.current = -horizontalDelta / 160;
      renderFrame();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [renderFrame]);

  const nudge = (deltaSlots: number) => {
    // Smooth burst nudge for desktop arrow buttons & keyboard
    velocityRef.current = deltaSlots * 3.1;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      nudge(1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nudge(-1);
    }
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const im = e.currentTarget;
    if (im.dataset.webpRetried) return;
    const raw = im.getAttribute("src") ?? "";
    const webp = fallbackToWebp(raw);
    if (webp && webp !== raw) {
      im.dataset.webpRetried = "1";
      im.src = webp;
    }
  };

  return (
    <div
      ref={ref}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Interactive artwork gallery"
      className={cn(
        "tgh-root relative overflow-hidden select-none touch-pan-y focus:outline-none",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
      onPointerDown={handlePointerDown}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hoverRef.current = true;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") hoverRef.current = false;
      }}
      onKeyDown={handleKeyDown}
      {...props}
      style={{ containerType: "size", ...props.style }}
    >
      <style>{`
        .tgh-nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          width: 42px;
          height: 42px;
          border-radius: 999px;
          display: grid;
          place-items: center;
          background: rgba(23, 18, 15, 0.72);
          color: #F0E5D5;
          font-size: 22px;
          line-height: 1;
          border: 1px solid rgba(195, 162, 116, 0.42);
          backdrop-filter: blur(8px);
          cursor: pointer;
          opacity: 0.78;
          transition: opacity 0.2s ease, background 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
        }
        .tgh-nav-btn:hover, .tgh-nav-btn:focus-visible {
          opacity: 1;
          background: rgba(48, 34, 25, 0.92);
          border-color: rgba(240, 229, 213, 0.75);
          transform: translateY(-50%) scale(1.06);
          outline: none;
        }
        .tgh-nav-prev { left: clamp(12px, 2.5vw, 28px); }
        .tgh-nav-next { right: clamp(12px, 2.5vw, 28px); }
        .tgh-hint {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 15;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(195, 162, 116, 0.72);
          pointer-events: none;
          white-space: nowrap;
        }
      `}</style>

      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: layout ? 1 : 0,
          perspective: `${+(r * CAMERA).toFixed(3)}cqw`,
          perspectiveOrigin: `50% ${axis}%`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {Array.from({ length: columns }, (_, t) => {
          const initialIdx = wrapMod(columns - 1 - t, imgCount);
          const img = images[initialIdx];
          return (
            <div
              key={t}
              ref={(el) => {
                tileRefs.current[t] = el;
              }}
              data-img-idx={initialIdx}
              className="absolute will-change-transform"
              style={{
                left: `calc(50% - ${u(aspectRatio / 2)})`,
                top: `calc(${axis}% - ${u(0.5)})`,
                width: u(aspectRatio),
                height: u(1),
                transformStyle: "preserve-3d",
              }}
            >
              {Array.from({ length: SLICES }, (_, k) => (
                <div
                  key={k}
                  className={cn(
                    "absolute top-0 overflow-hidden bg-muted",
                    k === 0 && "rounded-l-lg",
                    k === SLICES - 1 && "rounded-r-lg",
                  )}
                  style={{
                    left: u((aspectRatio - share) / 2),
                    width:
                      k === SLICES - 1 ? u(share) : `calc(${u(share)} + 1px)`,
                    height: u(1),
                    transform: turn(
                      (aspectRatio / 2 - (k + 0.5) * share) * unit,
                    ),
                  }}
                >
                  {img ? (
                    <img
                      src={img.src}
                      alt={k === 0 ? (img.alt ?? "") : ""}
                      draggable={false}
                      onError={handleImgError}
                      className="absolute top-0 max-w-none object-cover pointer-events-none"
                      style={{
                        left: u(-k * share),
                        width: u(aspectRatio),
                        height: u(1),
                      }}
                    />
                  ) : null}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        data-tgh-nav="prev"
        className="tgh-nav-btn tgh-nav-prev"
        onClick={() => nudge(1)}
        aria-label="Scroll gallery left"
      >
        ‹
      </button>
      <button
        type="button"
        data-tgh-nav="next"
        className="tgh-nav-btn tgh-nav-next"
        onClick={() => nudge(-1)}
        aria-label="Scroll gallery right"
      >
        ›
      </button>

      <span className="tgh-hint" aria-hidden="true">
        Drag · Scroll · Click to view
      </span>

      {children}
    </div>
  );
}

export default TiltedGridHero;

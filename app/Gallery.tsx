"use client";
import { useRef, useState } from "react";

const art = [["banner.jpg", "Official banner"], ["sion-lily.jpg", "Portrait with lilies"], ["sion-hero.png", "Full body"], ["sion-full.png", "Little Sion"], ["sion-portrait.jpg", "Cheerful Sion"]];

export default function Gallery() {
  const box = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const step = (n: number) => setAt((v) => (v + n + art.length) % art.length);
  return (
    <>
      <div className="film">
        {art.map(([f, label], i) => (
          <button key={f} onClick={() => { setAt(i); box.current?.showModal(); }}>
            <img src={`/images/${f}`} alt={label} loading="lazy" />
            <span className="meta">{label}</span>
          </button>
        ))}
      </div>
      <dialog ref={box} aria-label="Character gallery" onKeyDown={(e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); }}>
        <img key={at} src={`/images/${art[at][0]}`} alt={art[at][1]} />
        <div className="controls">
          <button onClick={() => step(-1)} aria-label="Previous artwork">‹</button>
          <button onClick={() => box.current?.close()}>Close</button>
          <button onClick={() => step(1)} aria-label="Next artwork">›</button>
        </div>
      </dialog>
    </>
  );
}

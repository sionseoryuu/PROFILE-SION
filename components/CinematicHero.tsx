"use client";
import { useEffect, useState } from "react";
import AmbientParticles from "./AmbientParticles";

interface CinematicHeroProps {
  tagline: string;
  headline: string;
  bio: string;
  primaryButtonLabel: string;
  heroBackground?: string;
  characterImage?: string;
}

export default function CinematicHero({
  tagline,
  headline,
  bio,
  primaryButtonLabel,
  heroBackground = "/images/fantasy-hero-bg.jpg",
  characterImage = "/images/sion-hero.png",
}: CinematicHeroProps) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || window.innerWidth < 768) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setOffsetY(Math.min(window.scrollY, 700));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const headlineParts = headline.split("*");

  return (
    <section id="top" className="hero-stage" aria-label="Welcome to Sion Seoryu Universe">
      {/* Layer 1: Full-width cinematic dark brown fantasy environment */}
      <div
        className="hero-bg-layer"
        style={{ transform: `translate3d(0, ${offsetY * 0.22}px, 0) scale(1.04)` }}
      >
        <img
          src={heroBackground}
          alt=""
          className="hero-bg-img"
          fetchPriority="high"
        />
      </div>
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      {/* Layer 3: Subtle floating golden dust particles */}
      <AmbientParticles className="hero-particles" />

      {/* Ornamental top/bottom border accents */}
      <div className="hero-frame-border" aria-hidden="true">
        <span className="hf-corner tl" />
        <span className="hf-corner tr" />
        <span className="hf-corner bl" />
        <span className="hf-corner br" />
      </div>

      {/* Main Hero Grid: Typography left/front, Official Sion character right */}
      <div className="hero-inner">
        {/* Layer 5: Oversized Editorial Hero Typography (Exclusive to Hero) */}
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="rune" aria-hidden="true">◆</span> {tagline} <span className="rune" aria-hidden="true">◆</span>
          </p>
          <h1 className="hero-headline">
            {headlineParts.map((part, idx) =>
              idx % 2 === 1 ? <em key={idx}>{part}</em> : <span key={idx}>{part}</span>
            )}
          </h1>
          <p className="hero-desc">{bio}</p>
          <div className="hero-cta-row">
            <a className="btn-rpg solid" href="#about">
              {primaryButtonLabel}
            </a>
            <a className="btn-rpg ghost" href="#support">
              Support Sion <span aria-hidden="true">♡</span>
            </a>
          </div>
          <div className="hero-meta-strip">
            <span>Creator Universe</span>
            <span className="dot" aria-hidden="true">◇</span>
            <span>Fantasy Archive</span>
            <span className="dot" aria-hidden="true">◇</span>
            <span>Est. Sion Seoryu</span>
          </div>
        </div>

        {/* Layer 2: Official Sion Full-Body Artwork */}
        <div
          className="hero-character-wrap"
          style={{ transform: `translate3d(0, ${offsetY * 0.08}px, 0)` }}
        >
          <div className="hero-aura" aria-hidden="true" />
          <img
            src={characterImage}
            alt="Official full-body artwork of Sion Seoryu"
            className="hero-character-img"
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#about" className="hero-scroll-cue" aria-label="Scroll to Character Archive">
        <span className="meta">Enter Archive</span>
        <span className="scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

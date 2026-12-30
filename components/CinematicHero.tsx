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
  heroBackground = "/images/rpg-desk-banner.webp",
  characterImage = "/images/sion-hero.webp",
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
      {/* Layer 1: New bespoke RPG Desk & Sunlit Archive background */}
      <div
        className="hero-bg-layer"
        style={{ transform: `translate3d(0, ${offsetY * 0.2}px, 0) scale(1.04)` }}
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

      {/* Ornamental RPG window frame */}
      <div className="hero-frame-border" aria-hidden="true">
        <span className="hf-corner tl" />
        <span className="hf-corner tr" />
        <span className="hf-corner bl" />
        <span className="hf-corner br" />
      </div>

      {/* Main Hero Grid: Typography left/front, Official Sion character right */}
      <div className="hero-inner">
        {/* Layer 5: Oversized Editorial Hero Typography with smooth morph reveal */}
        <div className="hero-copy hero-morph-in">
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
            <a className="btn-rpg solid morph-btn" href="#about">
              {primaryButtonLabel}
            </a>
            <a className="btn-rpg ghost morph-btn" href="#support">
              Support Sion <span aria-hidden="true">♡</span>
            </a>
          </div>
          <div className="hero-meta-strip">
            <span>Creator Universe</span>
            <span className="dot" aria-hidden="true">◇</span>
            <span>Interactive Journal</span>
            <span className="dot" aria-hidden="true">◇</span>
            <span>Sion Seoryu</span>
          </div>
        </div>

        {/* Layer 2: Official Sion Full-Body Artwork with gentle morph float */}
        <div
          className="hero-character-wrap hero-char-morph"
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
        <span className="meta">Open Archive</span>
        <span className="scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

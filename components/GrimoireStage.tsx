"use client";
import { useEffect, useState } from "react";
import AmbientParticles from "./AmbientParticles";

interface ProfileData {
  display_name?: string;
  title_role?: string;
  personality?: string;
  short_bio?: string;
  biography?: string;
  character_image_url?: string;
}

interface GrimoireStageProps {
  tagline: string;
  headline: string;
  bio: string;
  primaryButtonLabel: string;
  heroBackground?: string;
  characterImage?: string;
  profile: ProfileData;
}

export default function GrimoireStage({
  tagline,
  headline,
  bio,
  primaryButtonLabel,
  heroBackground = "/images/rpg-desk-banner.jpg",
  characterImage = "/images/sion-hero.png",
  profile,
}: GrimoireStageProps) {
  const [phase, setPhase] = useState<"idle" | "zooming" | "open">("idle");
  const [bookTab, setBookTab] = useState<"bio" | "gallery">("bio");
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || window.innerWidth < 768) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffsetY(Math.min(window.scrollY, 700)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scroll while the AAA Grimoire book overlay is open
  useEffect(() => {
    if (phase === "open") {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeBook();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [phase]);

  const openBook = () => {
    if (phase !== "idle") return;
    setBookTab("bio");
    setPhase("zooming");
    window.setTimeout(() => {
      setPhase("open");
    }, 520);
  };

  const closeBook = () => {
    setPhase("idle");
  };

  const jumpTo = (hash: string) => {
    setPhase("idle");
    window.setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  const headlineParts = headline.split("*");
  const fullBio =
    profile.biography ||
    "A creator universe shaped by warmth, elegance, storytelling, and fantasy-inspired imagination. Official biography details can be updated anytime through the Admin Archive.";

  return (
    <>
      <section
        id="top"
        className={`hero-stage aaa-stage ${phase === "zooming" ? "is-camera-diving" : ""} ${phase === "open" ? "is-book-open" : ""}`}
        aria-label="Welcome to Sion Seoryu Universe"
      >
        {/* Layer 1: Antique Wooden Sanctuary Desk Background */}
        <div
          className="hero-bg-layer aaa-desk-camera"
          style={phase === "idle" ? { transform: `translate3d(0, ${offsetY * 0.2}px, 0) scale(1.04)` } : undefined}
        >
          <img src={heroBackground} alt="" className="hero-bg-img" fetchPriority="high" />
        </div>
        <div className="hero-vignette" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />
        <div className="camera-flash" aria-hidden="true" />

        <AmbientParticles className="hero-particles" />

        {/* Ornamental Frame */}
        <div className="hero-frame-border" aria-hidden="true">
          <span className="hf-corner tl" />
          <span className="hf-corner tr" />
          <span className="hf-corner bl" />
          <span className="hf-corner br" />
        </div>

        {/* Clickable Glowing Grimoire Hotspot on the Left Desk */}
        <button
          type="button"
          className="desk-book-hotspot"
          onClick={openBook}
          aria-label="Open Sion Seoryu's About Book"
        >
          <span className="hotspot-ring" aria-hidden="true" />
          <span className="hotspot-dot" aria-hidden="true">✦</span>
          <span className="hotspot-label">Open Diary · About Sion</span>
        </button>

        {/* Main Hero Composition */}
        <div className="hero-inner aaa-hero-content">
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
              <button type="button" className="btn-rpg solid morph-btn" onClick={openBook}>
                {primaryButtonLabel} <span aria-hidden="true">✦</span>
              </button>
              <a className="btn-rpg ghost morph-btn" href="#support">
                Support Sion <span aria-hidden="true">♡</span>
              </a>
            </div>
            <div className="hero-meta-strip">
              <span>Click the book or button to dive in</span>
              <span className="dot" aria-hidden="true">◇</span>
              <span>Sion Seoryu</span>
            </div>
          </div>

          <div
            className="hero-character-wrap hero-char-morph"
            style={phase === "idle" ? { transform: `translate3d(0, ${offsetY * 0.08}px, 0)` } : undefined}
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

        <a href="#about" className="hero-scroll-cue" aria-label="Scroll to Character Archive">
          <span className="meta">Scroll Archive</span>
          <span className="scroll-line" aria-hidden="true" />
        </a>
      </section>

      {/* ============ AAA 3D OPEN GRIMOIRE BOOK MODAL ============ */}
      {phase === "open" && (
        <div
          className="grimoire-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Sion Seoryu Character Grimoire"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBook();
          }}
        >
          <div className="grimoire-book">
            {/* Book Top Action */}
            <button
              type="button"
              className="grimoire-close"
              onClick={closeBook}
              aria-label="Close book and return to desk"
            >
              × Close Book
            </button>

            {/* Left Cover / Portrait Page */}
            <div className="grimoire-page left-page">
              <div className="parchment-header">
                <span className="book-kicker">ARCHIVE · CODEX I</span>
                <span className="book-kicker">SION SEORYU</span>
              </div>

              <div className="book-portrait-frame">
                <img
                  src={profile.character_image_url || "/images/sion-lily.jpg"}
                  alt="Sion Seoryu portrait with crimson lilies"
                />
                <span className="photo-tape tl" aria-hidden="true" />
                <span className="photo-tape br" aria-hidden="true" />
              </div>

              <div className="book-tab-row" role="tablist" aria-label="Grimoire pages">
                <button
                  type="button"
                  role="tab"
                  aria-selected={bookTab === "bio"}
                  className={`book-tab ${bookTab === "bio" ? "is-active" : ""}`}
                  onClick={() => setBookTab("bio")}
                >
                  Story & Profile
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={bookTab === "gallery"}
                  className={`book-tab ${bookTab === "gallery" ? "is-active" : ""}`}
                  onClick={() => setBookTab("gallery")}
                >
                  Quick Jump
                </button>
              </div>

              <div className="wax-seal" aria-hidden="true">✦</div>
            </div>

            {/* Book Center Spine */}
            <div className="grimoire-spine" aria-hidden="true">
              <span className="spine-ring" />
              <span className="spine-ring" />
              <span className="spine-ring" />
              <span className="spine-ring" />
            </div>

            {/* Right Parchment Page */}
            <div className="grimoire-page right-page" key={bookTab}>
              {bookTab === "bio" ? (
                <div className="parchment-content page-flip-in">
                  <div className="parchment-header">
                    <span className="book-kicker">CHARACTER ENTRY</span>
                    <span className="book-kicker">PAGE 01</span>
                  </div>
                  <h2 className="book-title">{profile.display_name || "Sion Seoryu"}</h2>
                  <p className="book-role">{profile.title_role || "Storyteller & Creator"}</p>
                  <div className="book-divider" aria-hidden="true">◇ ◆ ◇</div>
                  <p className="book-quote">
                    &ldquo;{profile.short_bio || "A little universe, filled with stories and imagination."}&rdquo;
                  </p>
                  <p className="book-bio">{fullBio}</p>

                  <div className="book-stats-grid">
                    <div>
                      <span className="book-stat-label">Atmosphere</span>
                      <strong>{profile.personality || "Warm · Dreamy · Elegant"}</strong>
                    </div>
                    <div>
                      <span className="book-stat-label">Chapter</span>
                      <strong>Creator Universe</strong>
                    </div>
                  </div>

                  <div className="book-actions">
                    <button type="button" className="book-btn primary" onClick={() => jumpTo("#character")}>
                      Slide Photo Gallery →
                    </button>
                    <button type="button" className="book-btn" onClick={() => jumpTo("#support")}>
                      Support Sion ♡
                    </button>
                  </div>
                </div>
              ) : (
                <div className="parchment-content page-flip-in">
                  <div className="parchment-header">
                    <span className="book-kicker">TABLE OF CONTENTS</span>
                    <span className="book-kicker">INDEX</span>
                  </div>
                  <h2 className="book-title">Explore Chapters</h2>
                  <div className="book-divider" aria-hidden="true">◇ ◆ ◇</div>
                  <ul className="book-index">
                    <li>
                      <button type="button" onClick={() => jumpTo("#about")}>
                        <span>Chapter 01</span> <strong>Character Archive</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#character")}>
                        <span>Chapter 02</span> <strong>Memory Carousel</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#portfolio")}>
                        <span>Chapter 03</span> <strong>Creative Archives</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#activities")}>
                        <span>Chapter 04</span> <strong>Moments & Activities</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#merch")}>
                        <span>Chapter 05</span> <strong>Treasures of Sion</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#support")}>
                        <span>Chapter 06</span> <strong>Support The Journey</strong> <em>→</em>
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

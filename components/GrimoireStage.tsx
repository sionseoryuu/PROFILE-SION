"use client";
import { useEffect, useState } from "react";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";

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
  characterImage = "/images/sion-hero.png",
  profile,
}: GrimoireStageProps) {
  const [phase, setPhase] = useState<"idle" | "open">("idle");
  const [bookTab, setBookTab] = useState<"bio" | "gallery">("bio");

  useEffect(() => {
    if (phase === "open") {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setPhase("idle");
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

  const jumpTo = (hash: string) => {
    setPhase("idle");
    window.setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  // Split headline on *asterisks* for line 1 / italic accent line 2
  const parts = headline.split("*");
  const titleLine1 = (parts[0] || "Welcome to the world of").trim();
  const titleLine2 = (parts[1] || "Sion Seoryu.").trim();

  const fullBio =
    profile.biography ||
    "A creator universe shaped by warmth, elegance, storytelling, and fantasy-inspired imagination. Official biography details can be updated anytime through the Admin Archive.";

  return (
    <>
      <OrbitHero
        tagline={tagline}
        titleLine1={titleLine1}
        titleLine2={titleLine2}
        subtitle={bio}
        primaryCta={primaryButtonLabel}
        secondaryCta="Support Sion ♡"
        centerImage={characterImage}
        ringSeconds={44}
        onPrimaryClick={() => {
          setBookTab("bio");
          setPhase("open");
        }}
      />

      {/* Interactive 3D Open Grimoire Book Modal */}
      {phase === "open" && (
        <div
          className="grimoire-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Sion Seoryu Character Grimoire"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPhase("idle");
          }}
        >
          <div className="grimoire-book">
            <button
              type="button"
              className="grimoire-close"
              onClick={() => setPhase("idle")}
              aria-label="Close book"
            >
              × Close Book
            </button>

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
                  Story &amp; Profile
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

            <div className="grimoire-spine" aria-hidden="true">
              <span className="spine-ring" />
              <span className="spine-ring" />
              <span className="spine-ring" />
              <span className="spine-ring" />
            </div>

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
                      View Curved Gallery →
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
                        <span>Chapter 02</span> <strong>Portraits &amp; Expressions</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#portfolio")}>
                        <span>Chapter 03</span> <strong>Creative Archives</strong> <em>→</em>
                      </button>
                    </li>
                    <li>
                      <button type="button" onClick={() => jumpTo("#activities")}>
                        <span>Chapter 04</span> <strong>Moments &amp; Activities</strong> <em>→</em>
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

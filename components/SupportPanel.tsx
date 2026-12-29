import AmbientParticles from "./AmbientParticles";
import OrnamentalFrame from "./OrnamentalFrame";
import FantasySectionHeader from "./FantasySectionHeader";
import type { Item } from "@/lib/content";

function safeExternal(u?: string | null) {
  return u && u.startsWith("https://") ? u : undefined;
}

export default function SupportPanel({ platforms }: { platforms: Item[] }) {
  const active = platforms.filter((p) => p.is_active !== false && safeExternal(p.external_url));
  const primary = active[0];

  return (
    <section id="support" className="support-chapter">
      <div className="support-bg-wrap" aria-hidden="true">
        <img src="/images/fantasy-support-bg.jpg" alt="" className="support-bg-img" loading="lazy" />
        <div className="support-bg-overlay" />
      </div>
      <AmbientParticles />

      <div className="chapter-container support-inner">
        <FantasySectionHeader
          chapter="Chapter 06"
          label="Support The Journey"
          titlePrefix="Every Little Support Becomes a"
          titleAccent="Story."
          subtitle="Every little support means a lot. Thank you for being part of this little universe."
        />

        <OrnamentalFrame className="support-panel">
          <div className="support-chibi-wrap">
            <img
              src="/images/sion-full.png"
              alt="Little Sion"
              className="support-chibi"
              loading="lazy"
            />
          </div>

          <div className="support-actions">
            {primary ? (
              <a
                href={safeExternal(primary.external_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-rpg solid support-main-cta"
              >
                SUPPORT SION <span aria-hidden="true">♡</span>
              </a>
            ) : (
              <p className="meta">Support platforms have not been configured yet.</p>
            )}

            {active.length > 0 && (
              <div className="support-platforms">
                {active.map((p) => (
                  <a
                    key={p.id}
                    href={safeExternal(p.external_url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="support-platform-card"
                  >
                    <div className="sp-head">
                      {safeExternal(p.icon) ? (
                        <img src={p.icon} alt="" className="sp-icon" />
                      ) : (
                        <span className="sp-rune" aria-hidden="true">✦</span>
                      )}
                      <strong>{p.name}</strong>
                      <span className="sp-arrow" aria-hidden="true">↗</span>
                    </div>
                    {p.description && <p className="sp-desc">{p.description}</p>}
                  </a>
                ))}
              </div>
            )}
          </div>
        </OrnamentalFrame>
      </div>
    </section>
  );
}

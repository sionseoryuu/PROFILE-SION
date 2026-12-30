import { Fragment } from "react";
import { FaTiktok, FaYoutube, FaInstagram, FaEnvelope, FaLink } from "react-icons/fa6";
import { list, order, sections, safeExternalUrl, type Item } from "@/lib/content";
import GrimoireStage from "@/components/GrimoireStage";
import FantasySectionHeader from "@/components/FantasySectionHeader";
import OrnamentalFrame from "@/components/OrnamentalFrame";
import ArtworkGallery from "@/components/ArtworkGallery";
import ProductShowcase from "@/components/ProductShowcase";
import SupportPanel from "@/components/SupportPanel";

export const revalidate = 60;

const ICON_MAP: Record<string, typeof FaLink> = {
  tiktok: FaTiktok,
  youtube: FaYoutube,
  instagram: FaInstagram,
  email: FaEnvelope,
};

export default async function Home() {
  const [settingsRes, galleryRes, ...sectionData] = await Promise.all([
    list("site_settings"),
    list("gallery_items"),
    ...Object.values(sections).map((s) => list(s.table)),
  ]);

  const content: Record<string, Item[]> = {};
  Object.keys(sections).forEach((id, i) => {
    content[id] = [...sectionData[i].items].sort(
      (x, y) => Number(x.display_order ?? 0) - Number(y.display_order ?? 0)
    );
  });

  // Activities default newest first
  content.activities.sort((x, y) =>
    String(y.activity_date ?? "").localeCompare(String(x.activity_date ?? ""))
  );

  const galleryItems = [...galleryRes.items]
    .filter((g) => g.status !== "draft")
    .sort((x, y) => Number(x.display_order ?? 0) - Number(y.display_order ?? 0));

  const homeSettings = (settingsRes.items.find((r) => r.setting_key === "home")?.setting_value ?? {}) as Record<string, any>;
  const contactEmail = homeSettings.contact_email || "sionseoryu@gmail.com";
  const orbitSocials = [
    ...content.connect
      .filter((s) => s.is_active !== false && safeExternalUrl(s.external_url))
      .map((s) => ({
        id: String(s.id),
        platform: String(s.platform || "Social"),
        username: s.username ? String(s.username) : "Official Channel",
        external_url: safeExternalUrl(s.external_url)!,
      })),
    {
      id: "email",
      platform: "Email",
      username: contactEmail,
      external_url: `mailto:${contactEmail}`,
    },
  ];

  return (
    <>
      <GrimoireStage
        tagline={homeSettings.tagline || "Official Creator Archive"}
        headline={homeSettings.headline || "Welcome to the world of *Sion Seoryu.*"}
        bio={
          homeSettings.bio ||
          "A little universe, where stories, creativity, and imagination come together."
        }
        primaryButtonLabel={homeSettings.button || "About Sion · Open Book"}
        heroBackground={homeSettings.hero_bg || "/images/rpg-desk-banner.webp"}
        characterImage="/images/sion-full.webp"
        socialLinks={orbitSocials}
        profile={content.about?.[0] ?? {}}
      />

      {order(homeSettings.order).map((id) => {
        const items = content[id];

        if (id === "about") {
          const profile = items[0];
          const bio =
            profile?.biography ||
            "A creator universe shaped by warmth, elegance, storytelling, and fantasy-inspired imagination. Official biography details can be updated anytime through the Admin Archive.";
          return (
            <Fragment key={id}>
              <section id="about" className="chapter-section chapter-about">
                <div className="chapter-container">
                  <FantasySectionHeader
                    label="Character Archive"
                    titlePrefix="The Story of"
                    titleAccent="Sion"
                  />

                  <div className="character-archive-grid">
                    <OrnamentalFrame className="character-portrait-frame">
                      <img
                        src={profile?.character_image_url || "/images/sion-lily.webp"}
                        alt="Portrait of Sion Seoryu with crimson lilies"
                        loading="lazy"
                      />
                    </OrnamentalFrame>

                    <div className="character-info-panel ornamental-card">
                      <div className="char-badge-row">
                        <span className="meta">◆ Creator Profile ◆</span>
                        <span className="char-role">{profile?.title_role || "Storyteller & Creator"}</span>
                      </div>
                      <h3 className="char-name">{profile?.display_name || "Sion Seoryu"}</h3>
                      <p className="char-tagline">
                        {profile?.short_bio || "A little universe, filled with stories and imagination."}
                      </p>

                      <div className="char-stats">
                        <div className="char-stat">
                          <span className="meta">Identity</span>
                          <strong>Creator & Artist</strong>
                        </div>
                        <div className="char-stat">
                          <span className="meta">Atmosphere</span>
                          <strong>{profile?.personality || "Warm · Dreamy · Elegant"}</strong>
                        </div>
                      </div>

                      <p className="char-bio">
                        {bio.length > 320 ? `${bio.slice(0, 320)}…` : bio}
                      </p>
                      {bio.length > 320 && (
                        <details className="char-details">
                          <summary className="btn-rpg ghost sm">Discover More</summary>
                          <p className="char-bio-full">{bio}</p>
                        </details>
                      )}
                      <div className="char-cta">
                        <a href="#character" className="btn-rpg solid sm">
                          View Gallery
                        </a>
                        <a href="#portfolio" className="btn-rpg ghost sm">
                          Creative Archives
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="character" className="chapter-section chapter-gallery-bleed">
                <div className="chapter-container">
                  <FantasySectionHeader
                    label="Gallery of Memories"
                    titlePrefix="Portraits &"
                    titleAccent="Expressions"
                    subtitle="Official artwork, portraits, and miniature moments from Sion's universe."
                  />
                </div>
                <ArtworkGallery items={galleryItems} />
              </section>
            </Fragment>
          );
        }

        if (id === "portfolio") {
          return (
            <section key={id} id="portfolio" className="chapter-section chapter-portfolio">
              <div className="chapter-container">
                <FantasySectionHeader
                  label="Creative Archives"
                  titlePrefix="Memories &"
                  titleAccent="Creations"
                  subtitle="A curated archive of illustrations, collaborations, and creative stories."
                />

                {items.length > 0 ? (
                  <div className="editorial-grid">
                    {items.map((proj) => {
                      const extUrl = safeExternalUrl(proj.external_url);
                      return (
                        <article key={proj.id} className="editorial-card ornamental-card">
                          {proj.cover_image && (
                            <div className="editorial-media">
                              <img src={proj.cover_image} alt={proj.title ?? "Project"} loading="lazy" />
                            </div>
                          )}
                          <div className="editorial-body">
                            {proj.category && <span className="meta">{proj.category}</span>}
                            <h3>{proj.title}</h3>
                            {proj.description && <p>{proj.description}</p>}
                            {extUrl && (
                              <a
                                href={extUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-rpg ghost sm"
                              >
                                Explore Project ↗
                              </a>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty-archive ornamental-card">
                    <span className="rune" aria-hidden="true">◇</span>
                    <h3>The Archives Are Opening Soon</h3>
                    <p>
                      New creative projects and stories are currently being prepared. Add entries anytime through the Admin Dashboard.
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        }

        if (id === "activities") {
          return (
            <section key={id} id="activities" className="chapter-section chapter-activities">
              <div className="chapter-container">
                <FantasySectionHeader
                  label="Moments Along the Way"
                  titlePrefix="Moments &"
                  titleAccent="Activities"
                  subtitle="Chronicles, milestones, and event documentation arranged newest first."
                />

                {items.length > 0 ? (
                  <ol className="timeline-list">
                    {items.map((act) => {
                      const extUrl = safeExternalUrl(act.external_url);
                      return (
                        <li key={act.id} className="timeline-item ornamental-card">
                          <span className="timeline-marker" aria-hidden="true">◆</span>
                          {act.activity_date && <span className="meta">{act.activity_date}</span>}
                          <h3>{act.title}</h3>
                          {act.cover_image && (
                            <div className="timeline-media">
                              <img src={act.cover_image} alt={act.title ?? "Activity"} loading="lazy" />
                            </div>
                          )}
                          {act.description && <p>{act.description}</p>}
                          {extUrl && (
                            <a
                              href={extUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-link"
                            >
                              View Documentation ↗
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                ) : (
                  <div className="empty-archive ornamental-card">
                    <span className="rune" aria-hidden="true">◇</span>
                    <h3>New Memories on the Way</h3>
                    <p>
                      Upcoming milestones, streams, and special moments will be chronicled right here on the timeline.
                    </p>
                  </div>
                )}
              </div>
            </section>
          );
        }

        if (id === "merch") {
          return (
            <section key={id} id="merch" className="chapter-section chapter-merch">
              <div className="chapter-container">
                <FantasySectionHeader
                  label="Treasures of Sion"
                  titlePrefix="Special"
                  titleAccent="Collections"
                  subtitle="Official limited releases and keepsakes crafted for Sion's community."
                />
                <ProductShowcase items={items} />
              </div>
            </section>
          );
        }

        if (id === "support") {
          return <SupportPanel key={id} platforms={items} />;
        }

        if (id === "connect") {
          const activeSocials = items.filter((s) => s.is_active !== false && safeExternalUrl(s.external_url));
          return (
            <section key={id} id="connect" className="chapter-section chapter-connect">
              <div className="chapter-container">
                <FantasySectionHeader
                  label="Connect With Sion"
                  titlePrefix="Find Me Around the"
                  titleAccent="Internet."
                />

                <div className="social-grid">
                  {activeSocials.map((s) => {
                    const keyName = String(s.platform ?? "").toLowerCase();
                    const Icon = ICON_MAP[keyName] ?? FaLink;
                    return (
                      <a
                        key={s.id}
                        href={safeExternalUrl(s.external_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-card ornamental-card"
                      >
                        <div className="social-icon-wrap" aria-hidden="true">
                          <Icon />
                        </div>
                        <div className="social-info">
                          <h3>{s.platform}</h3>
                          <span className="meta">{s.username || "Official Channel"}</span>
                        </div>
                        <span className="social-arrow" aria-hidden="true">↗</span>
                      </a>
                    );
                  })}

                  <a href={`mailto:${contactEmail}`} className="social-card ornamental-card">
                    <div className="social-icon-wrap" aria-hidden="true">
                      <FaEnvelope />
                    </div>
                    <div className="social-info">
                      <h3>Email</h3>
                      <span className="meta">{contactEmail}</span>
                    </div>
                    <span className="social-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </section>
          );
        }

        return null;
      })}
    </>
  );
}

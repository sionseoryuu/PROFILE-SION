import { Fragment } from "react";
import { FaTiktok, FaYoutube, FaInstagram, FaLink } from "react-icons/fa6";
import { list, order, sections, type Item } from "@/lib/content";
import Gallery from "./Gallery";

export const revalidate = 60;
const icons: Record<string, typeof FaLink> = { tiktok: FaTiktok, youtube: FaYoutube, instagram: FaInstagram };
const safe = (u?: string | null) => (u?.startsWith("https://") ? u : undefined);
const ext = { target: "_blank", rel: "noopener noreferrer" };

const chapters: Record<string, [string, string, string]> = {
  about: ["The Story of", "Sion", "This story is being written."],
  portfolio: ["Memories &", "Creations", "Something wonderful is being created."],
  activities: ["Moments Along the", "Way", "New memories are on the way."],
  merch: ["Treasures of", "Sion", "The first treasures are still being crafted."],
  support: ["Be Part of My", "Journey", "Support platforms have not been set up yet."],
  connect: ["Find Me Around the", "Internet", "Links will appear here."],
};

const Title = ({ label, a, b }: { label: string; a: string; b: string }) => (
  <div className="title">
    <span className="meta">◆ {label} ◆</span>
    <h2>{a} <em>{b}</em></h2>
  </div>
);

export default async function Home() {
  const [settings, ...data] = await Promise.all([list("site_settings"), ...Object.values(sections).map((s) => list(s.table))]);
  const content: Record<string, Item[]> = {};
  Object.keys(sections).forEach((id, i) => {
    content[id] = [...data[i].items].sort((x, y) => Number(x.display_order) - Number(y.display_order));
  });
  content.activities.sort((x, y) => String(y.activity_date ?? "").localeCompare(String(x.activity_date ?? "")));
  const h = (settings.items.find((r) => r.setting_key === "home")?.setting_value ?? {}) as unknown as Record<string, string> & { order?: unknown };
  const donate = content.support.filter((d) => safe(d.external_url));
  const headline = (h.headline || "Welcome to my little *universe.*").split("*");

  return (
    <>
      <section className="stage">
        <img className="banner" src="/images/banner.jpg" alt="Banner resmi Sion dengan bunga lili" width={1920} height={1080} fetchPriority="high" />
        <div className="embers" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ left: `${5 + i * 10}%`, animationDelay: `${(i * 7) % 10}s` }} />)}</div>
        <div className="lead">
          <span className="meta">{h.tagline || "A personal universe"}</span>
          <h1>{headline.map((t, i) => (i % 2 ? <em key={i}>{t}</em> : t))}</h1>
          <p>{h.bio || "A place for creativity, stories, projects, and everything I love to share."}</p>
          <div className="row">
            <a className="btn solid" href="#portfolio">{h.button || "Explore my world"}</a>
            <a className="btn" href="#support">Support Sion ♡</a>
          </div>
        </div>
      </section>
      {order(h.order).map((id) => {
        const [a, b, empty] = chapters[id];
        const items = content[id];
        return (
          <Fragment key={id}>
            <section id={id} className={`chapter ${id}`}>
              <Title label={sections[id].title} a={a} b={b} />
              {id === "about" ? (
                <div className="story">
                  <img className="frame" src="/images/sion-lily.jpg" alt="Potret Sion dengan bunga lili" loading="lazy" />
                  <div>
                    {items.length === 0 && <p>{empty}</p>}
                    {items.map((i) => {
                      const bio = i.biography ?? "";
                      return (
                        <div key={i.id}>
                          <h3>{i.display_name}</h3>
                          <p>{bio.slice(0, 280)}{bio.length > 280 && "…"}</p>
                          {bio.length > 280 && <details><summary className="btn">Read more</summary><p>{bio}</p></details>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : id === "support" ? (
                <div className="support-box frame">
                  <p>Every little support means a lot. Thank you for being part of this little universe.</p>
                  {donate.length === 0 && <p className="meta">{empty}</p>}
                  {donate[0] && <a className="btn solid big" href={donate[0].external_url!} {...ext}>SUPPORT SION ♡</a>}
                  <div className="row">
                    {donate.map((d) => (
                      <a key={d.id} className="btn" href={d.external_url!} {...ext}>
                        {safe(d.icon) && <img src={d.icon!} alt="" />}{d.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : items.length ? (
                <ul className={id === "activities" ? "timeline" : "cards"}>{items.map((i) => card(i, id))}</ul>
              ) : (
                <p className="empty">{empty}</p>
              )}
            </section>
            {id === "about" && (
              <section id="character" className="chapter">
                <Title label="Character gallery" a="Portraits &" b="Expressions" />
                <Gallery />
              </section>
            )}
          </Fragment>
        );
      })}
      <a className="float" href="#support">Support ♡</a>
    </>
  );
}

function card(i: Item, id: string) {
  const link = safe(i.purchase_url) ?? safe(i.external_url);
  const name = i.title ?? i.name ?? i.platform;
  const Icon = icons[i.platform?.toLowerCase() ?? ""] ?? FaLink;
  const wrap = (child: React.ReactNode) => (link ? <a href={link} {...ext}>{child}</a> : child);
  return (
    <li key={i.id}>
      {safe(i.cover_image) && wrap(<img src={i.cover_image!} alt={name ?? ""} loading="lazy" />)}
      {(i.activity_date || i.category) && <span className="meta">{i.activity_date ?? i.category}</span>}
      <h3>{wrap(<>{id === "connect" && <Icon />} {name}</>)}</h3>
      {i.description && <p>{i.description}</p>}
      {i.price != null && <p className="price">Rp {Number(i.price).toLocaleString("id-ID")}</p>}
      {id === "merch" && <span className="meta">{i.status?.replace("_", " ")}</span>}
    </li>
  );
}

import { FaTiktok, FaYoutube, FaInstagram, FaLink } from "react-icons/fa6";
import { list, order, sections, type Item } from "@/lib/content";

export const revalidate = 60;
const icons: Record<string, typeof FaLink> = { tiktok: FaTiktok, youtube: FaYoutube, instagram: FaInstagram };

export default async function Home() {
  const [settings, ...data] = await Promise.all([list("site_settings"), ...Object.values(sections).map((s) => list(s.table))]);
  const content = Object.entries(sections).map(([id, s], i) => ({
    id, title: s.title,
    items: [...data[i].items].sort((a, b) => Number(a.display_order) - Number(b.display_order)),
  }));
  const links = content.find((c) => c.id === "connect")!;
  const home = settings.items.find((r) => r.setting_key === "home")?.setting_value as unknown as { order?: unknown } | undefined;
  const sorted = order(home?.order).map((id) => content.find((c) => c.id === id)!);
  const h = ((settings.items.find((r) => r.setting_key === "home")?.setting_value ?? {}) as unknown) as Record<string, string>;
  const socials = links.items.filter((s) => s.external_url?.startsWith("https://"));
  const headline = (h.headline || "A little world of *stories,* made with imagination.").split("*");
  return (
    <>
    <section className="hero">
      <div className="copy">
        <span className="meta">{h.tagline || "Welcome to my universe"}</span>
        <h1>{headline.map((t, i) => (i % 2 ? <em key={i}>{t}</em> : t))}</h1>
        <p>{h.bio || "A place for creativity, stories, projects, and everything I love to share."}</p>
        <div className="row">
          <a className="btn solid" href="#portfolio">{h.button || "Explore my world"}</a>
          <a className="btn" href="#support">Support Sion</a>
        </div>
      </div>
      <div className="figure"><img src="/images/sion-hero.png" alt="Sion berdiri dengan rompi cokelat" fetchPriority="high" /></div>
      <div className="bar">
        <a href="#character">Scroll to explore ↓</a>
        <div className="row icons">
          {socials.map((s) => {
            const Icon = icons[s.platform?.toLowerCase() ?? ""] ?? FaLink;
            return <a key={s.id} href={s.external_url!} aria-label={s.platform!} target="_blank" rel="noopener noreferrer"><Icon /></a>;
          })}
        </div>
      </div>
    </section>
    <section id="character" className="block">
      <span className="meta">The character</span>
      <h2>Meet the <em>character.</em></h2>
      <div className="gallery">
        {[["banner.jpg", "Official banner"], ["sion-lily.jpg", "Portrait with lilies"], ["sion-full.png", "Little Sion"], ["sion-portrait.jpg", "Cheerful Sion"]].map(([f, label]) => (
          <figure key={f}>
            <a href={`/images/${f}`} target="_blank"><img src={`/images/${f}`} alt={label} loading="lazy" /></a>
            <figcaption className="meta">{label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
    {sorted.map((c, n) => {
      const [label, start, word, empty] = chapters[c.id];
      return (
        <section key={c.id} id={c.id} className="block">
          <span className="meta">{String(n + 1).padStart(2, "0")} / {label}</span>
          <h2>{start} <em>{word}</em></h2>
          {c.items.length ? <ul className="grid">{c.items.map(card)}</ul> : <p className="empty">{empty}</p>}
        </section>
      );
    })}
    </>
  );
}

const chapters: Record<string, [string, string, string, string]> = {
  about: ["About", "Every character has", "a story.", "This story is being written."],
  portfolio: ["Portfolio", "Things made with", "imagination.", "Something wonderful is being created."],
  activities: ["Activities", "Moments that become", "memories.", "New memories are on the way."],
  merch: ["The collection", "Made to be", "remembered.", "The first collection is still on the drawing table."],
  support: ["Support", "Every little gesture", "means something.", "Support links will appear here."],
  connect: ["Connect", "Find me around", "the internet.", "Links will appear here."],
};

function card(i: Item) {
  const link = i.purchase_url ?? i.external_url;
  const name = i.title ?? i.name ?? i.display_name ?? i.platform;
  const wrap = (child: React.ReactNode) =>
    link?.startsWith("https://") ? <a href={link} target="_blank" rel="noopener noreferrer">{child}</a> : child;
  return (
    <li key={i.id}>
      {i.cover_image?.startsWith("https://") && wrap(<img className="thumb" src={i.cover_image} alt={name ?? ""} loading="lazy" />)}
      <h3>{wrap(name)}</h3>
      <p>{i.description ?? i.biography}</p>
      {i.price != null && <p>Rp {Number(i.price).toLocaleString("id-ID")}</p>}
    </li>
  );
}

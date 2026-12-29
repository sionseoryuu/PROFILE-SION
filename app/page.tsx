import Link from "next/link";
import Image from "next/image";
import { FaTiktok, FaYoutube, FaInstagram, FaLink, FaEnvelope, FaHeart } from "react-icons/fa6";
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
  return (
    <>
    <section className="cover">
      <span>{h.tagline || "Content creator"}</span>
      <h1>{h.title || "Sion Seoryuu"}</h1>
      <p>{h.bio || "A personal space for creativity, stories, projects, and everything I love to share."}</p>
      <a className="btn pill" href="#portfolio">{h.button || "Portfolio"} ↓</a>
      <div className="row icons">
        {socials.map((s) => {
          const Icon = icons[s.platform?.toLowerCase() ?? ""] ?? FaLink;
          return <a key={s.id} href={s.external_url!} aria-label={s.platform!} target="_blank" rel="noopener noreferrer"><Icon /></a>;
        })}
        <a href="mailto:sionseoryu@gmail.com" aria-label="Email"><FaEnvelope /></a>
        <a href="#support" aria-label="Support Sion"><FaHeart /></a>
      </div>
    </section>
    {sorted.map((c) => (
      <section key={c.id} id={c.id} className="block">
        <h2>{c.title}</h2>
        {c.id === "about" && <Image className="portrait" src="/images/sion-portrait.jpg" alt="Potret Sion" width={1000} height={1096} />}
        {c.items.length ? <ul className="grid">{c.items.map(card)}</ul> : c.id !== "about" && <p>Segera hadir.</p>}
      </section>
    ))}
    </>
  );
}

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

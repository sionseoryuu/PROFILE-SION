import Link from "next/link";
import { FaTiktok, FaYoutube, FaInstagram, FaLink, FaEnvelope, FaHeart } from "react-icons/fa6";
import { list } from "@/lib/content";

export const revalidate = 60;
const icons: Record<string, typeof FaLink> = { tiktok: FaTiktok, youtube: FaYoutube, instagram: FaInstagram };

export default async function Home() {
  const [links, settings] = await Promise.all([list("social_links"), list("site_settings")]);
  const h = ((settings.items.find((r) => r.setting_key === "home")?.setting_value ?? {}) as unknown) as Record<string, string>;
  const socials = links.items
    .filter((s) => s.external_url?.startsWith("https://"))
    .sort((a, b) => Number(a.display_order) - Number(b.display_order));
  return (
    <section className="cover">
      <span>{h.tagline || "Content creator"}</span>
      <h1>{h.title || "Sion Seoryuu"}</h1>
      <p>{h.bio || "A personal space for creativity, stories, projects, and everything I love to share."}</p>
      <Link className="btn pill" href="/portfolio">{h.button || "Portfolio"} ↓</Link>
      <div className="row icons">
        {socials.map((s) => {
          const Icon = icons[s.platform?.toLowerCase() ?? ""] ?? FaLink;
          return <a key={s.id} href={s.external_url!} aria-label={s.platform!} target="_blank" rel="noopener noreferrer"><Icon /></a>;
        })}
        <a href="mailto:sionseoryu@gmail.com" aria-label="Email"><FaEnvelope /></a>
        <Link href="/support" aria-label="Support Sion"><FaHeart /></Link>
      </div>
    </section>
  );
}

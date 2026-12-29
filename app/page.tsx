import Link from "next/link";
import { socials } from "@/lib/content";

export default function Home() {
  return (
    <section className="cover">
      <h1>Sion Seoryuu</h1>
      <p>A personal space for creativity, stories, projects, and everything I love to share.</p>
      <div className="row">
        <Link className="btn solid" href="/portfolio">Portfolio</Link>
        <Link className="btn" href="/support">Support Sion</Link>
      </div>
      <div className="row">
        {socials.map((s) => (
          <a key={s.id} href={s.external_url!} target="_blank" rel="noopener noreferrer">{s.platform}</a>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import BackToTop from "./BackToTop";
import type { Item } from "@/lib/content";

export default function FantasyFooter({
  items,
  socials,
  contactEmail = "sionseoryu@gmail.com",
  statement = "A little universe, filled with stories and imagination.",
}: {
  items: { id: string; title: string }[];
  socials: Item[];
  contactEmail?: string;
  statement?: string;
}) {
  return (
    <footer className="fantasy-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/images/logo.webp" alt="Sion Seoryu" className="footer-logo" loading="lazy" />
          <p className="footer-statement">{statement}</p>
          <a href={`mailto:${contactEmail}`} className="footer-email">
            {contactEmail}
          </a>
        </div>

        <div className="footer-col">
          <span className="meta">Navigation</span>
          <ul>
            <li><a href="/#top">Home</a></li>
            {items.map((it) => (
              <li key={it.id}>
                <a href={`/#${it.id}`}>{it.title}</a>
              </li>
            ))}
            <li><a href="/#character">Character Gallery</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <span className="meta">Connect</span>
          <ul>
            {socials.map((s) => (
              <li key={s.id}>
                <a href={s.external_url} target="_blank" rel="noopener noreferrer">
                  {s.platform} ↗
                </a>
              </li>
            ))}
            <li><Link href="/admin">Admin Archive</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} Sion Seoryu · All official artwork reserved.</small>
        <BackToTop />
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Playfair_Display, Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google";
import { list, order, sections } from "@/lib/content";
import Nav from "./Nav";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--f-display" });
const accent = Cormorant_Garamond({ subsets: ["latin"], weight: ["500"], style: "italic", variable: "--f-accent" });
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--f-mono" });

export const metadata = {
  metadataBase: new URL("https://profile-sion.vercel.app"),
  title: { default: "Sion Seoryuu", template: "%s | Sion Seoryuu" },
  description: "A little universe, created by Sion.",
  openGraph: { images: ["/images/banner.jpg"] },
};

const short: Record<string, string> = { about: "About", merch: "Merch", support: "Support" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const settings = await list("site_settings");
  const home = settings.items.find((r) => r.setting_key === "home")?.setting_value as unknown as { order?: unknown } | undefined;
  const items = order(home?.order).map((id) => ({ id, title: short[id] ?? sections[id].title }));
  return (
    <html lang="en" className={[display, accent, sans, mono].map((f) => f.variable).join(" ")}>
      <body>
        <header>
          <Link href="/" className="mark"><img src="/images/logo.png" alt="Sion Seoryuu" /></Link>
          <Nav items={items} />
          <a className="hello" href="mailto:sionseoryu@gmail.com">Say hello</a>
        </header>
        <main id="top">{children}</main>
        <footer>
          <p className="serif">A little universe, created with <em>imagination.</em></p>
          <a href="mailto:sionseoryu@gmail.com">sionseoryu@gmail.com</a>
          <small>© {new Date().getFullYear()} Sion Seoryuu · <Link href="/admin">Admin</Link></small>
        </footer>
      </body>
    </html>
  );
}

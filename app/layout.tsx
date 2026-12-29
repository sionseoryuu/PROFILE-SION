import Link from "next/link";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { list, order, sections } from "@/lib/content";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });

export const metadata = {
  title: { default: "Sion Seoryuu", template: "%s | Sion Seoryuu" },
  description: "A little universe, created by Sion.",
  openGraph: { images: ["/images/banner.jpg"] },
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  const settings = await list("site_settings");
  const home = settings.items.find((r) => r.setting_key === "home")?.setting_value as unknown as { order?: unknown } | undefined;
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <header>
          <Link href="/" className="mark"><img src="/images/logo.png" alt="Sion Seoryuu" /></Link>
          <nav>{order(home?.order).map((id) => <a key={id} href={`/#${id}`}>{sections[id].title}</a>)}</nav>
          <Link href="/admin" className="btn login">Login</Link>
        </header>
        <main>{children}</main>
        <footer>A little universe, created by Sion. © {new Date().getFullYear()}<br /><a href="mailto:sionseoryu@gmail.com">sionseoryu@gmail.com</a></footer>
      </body>
    </html>
  );
}

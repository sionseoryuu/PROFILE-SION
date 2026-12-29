import Link from "next/link";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { sections } from "@/lib/content";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });

export const metadata = {
  title: { default: "Sion Seoryuu", template: "%s | Sion Seoryuu" },
  description: "A little universe, created by Sion.",
};

const links = Object.entries(sections).map(([slug, s]) => (
  <Link key={slug} href={`/${slug}`}>{s.title}</Link>
));

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <header>
          <Link href="/" className="mark">Sion Seoryuu</Link>
          <details><summary>Menu</summary><nav>{links}</nav></details>
          <nav className="desk">{links}</nav>
        </header>
        <main>{children}</main>
        <footer>A little universe, created by Sion. © {new Date().getFullYear()}<br /><a href="mailto:sionseoryu@gmail.com">sionseoryu@gmail.com</a></footer>
      </body>
    </html>
  );
}

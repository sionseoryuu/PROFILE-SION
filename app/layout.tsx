import { Playfair_Display, Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google";
import { list, order, sections, socials } from "@/lib/content";
import FantasyNavbar from "@/components/FantasyNavbar";
import FantasyFooter from "@/components/FantasyFooter";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--f-display" });
const accent = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["italic"], variable: "--f-accent" });
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono" });

export const metadata = {
  metadataBase: new URL("https://profile-sion.vercel.app"),
  title: { default: "Sion Seoryu — Creator Universe", template: "%s | Sion Seoryu" },
  description: "A little universe, where stories, creativity, and imagination come together.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
  openGraph: {
    title: "Sion Seoryu — Creator Universe",
    description: "A little universe, filled with stories and imagination.",
    images: ["/images/banner.webp"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sion Seoryu — Creator Universe",
    description: "A little universe, filled with stories and imagination.",
    images: ["/images/banner.webp"],
  },
};

export const viewport = {
  themeColor: "#17120F",
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [settingsRes, socialRes] = await Promise.all([list("site_settings"), list("social_links")]);
  const home = (settingsRes.items.find((r) => r.setting_key === "home")?.setting_value ?? {}) as Record<string, any>;
  const navItems = order(home?.order).map((id) => ({ id, title: sections[id].title }));
  const socialList = socialRes.items.length > 0 ? socialRes.items.filter((s) => s.is_active !== false) : socials;

  return (
    <html lang="en" className={[display, accent, sans, mono].map((f) => f.variable).join(" ")}>
      <body>
        <ScrollProgress />
        <FantasyNavbar items={navItems} />
        <main>{children}</main>
        <FantasyFooter
          items={navItems}
          socials={socialList}
          contactEmail={home?.contact_email || "sionseoryu@gmail.com"}
          statement={home?.footer_statement || "A little universe, filled with stories and imagination."}
        />
      </body>
    </html>
  );
}

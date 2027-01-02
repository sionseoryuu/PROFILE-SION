import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Bunny Studio — Cute Bunny Creative Portfolio & Pricelist',
    template: '%s | Bunny Studio',
  },
  description:
    'Little Ideas, Big Creations! Portofolio profesional, katalog layanan kreatif, dan pricelist dengan identitas visual Cute Bunny pastel biru & pink.',
  openGraph: {
    title: 'Bunny Studio — Cute Bunny Creative Portfolio & Pricelist',
    description:
      "Welcome to my creative space! Explore my works, discover my services, and let's create something wonderful together.",
    type: 'website',
    locale: 'id_ID',
    siteName: 'Bunny Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bunny Studio — Cute Bunny Creative Portfolio & Pricelist',
    description: 'Little Ideas, Big Creations! Creative portfolio & pricelist.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-bunny-cream text-bunny-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}

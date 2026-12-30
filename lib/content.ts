import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const sections = {
  about: { title: "About", fullTitle: "About Sion", table: "profiles" },
  portfolio: { title: "Portfolio", fullTitle: "Portfolio", table: "portfolio_projects" },
  activities: { title: "Activities", fullTitle: "Activities", table: "activities" },
  merch: { title: "Merch", fullTitle: "Merchandise", table: "products" },
  support: { title: "Support", fullTitle: "Support Sion", table: "donation_platforms" },
  connect: { title: "Connect", fullTitle: "Connect", table: "social_links" },
} as const;

export type Item = Record<string, any>;

const KNOWN_WEBP_IMAGES = new Set([
  "banner",
  "fantasy-hero-bg",
  "fantasy-support-bg",
  "hero-bg",
  "logo",
  "rpg-desk-banner",
  "rpg-journal-bg",
  "sion-chibi-closeup",
  "sion-full",
  "sion-hero",
  "sion-lily",
  "sion-portrait",
]);

/**
 * Normalizes legacy local `/images/*.png|jpg|jpeg` paths to `.webp`
 * when a matching `.webp` asset exists in `public/images/`.
 * External URLs (e.g. Supabase Storage) are returned unchanged.
 */
export function normalizeImageUrl(u?: string | null): string | undefined {
  if (!u || typeof u !== "string") return undefined;
  const trimmed = u.trim();
  if (!trimmed) return undefined;
  const match = trimmed.match(/^(\/images\/)([^/?#]+)\.(png|jpe?g)([?#].*)?$/i);
  if (match) {
    const [, prefix, baseName, , suffix = ""] = match;
    if (KNOWN_WEBP_IMAGES.has(baseName.toLowerCase())) {
      return `${prefix}${baseName.toLowerCase()}.webp${suffix}`;
    }
  }
  return trimmed;
}

function normalizeRowImages(table: string, row: Item): Item {
  const next: Item = { ...row };
  if (typeof next.image_url === "string") {
    next.image_url = normalizeImageUrl(next.image_url) ?? next.image_url;
  }
  if (typeof next.cover_image === "string") {
    next.cover_image = normalizeImageUrl(next.cover_image) ?? next.cover_image;
  }
  if (typeof next.character_image_url === "string") {
    next.character_image_url = normalizeImageUrl(next.character_image_url) ?? next.character_image_url;
  }
  if (
    table === "site_settings" &&
    next.setting_key === "home" &&
    next.setting_value &&
    typeof next.setting_value === "object"
  ) {
    const val = next.setting_value as Record<string, any>;
    if (typeof val.hero_bg === "string") {
      next.setting_value = {
        ...val,
        hero_bg: normalizeImageUrl(val.hero_bg) ?? val.hero_bg,
      };
    }
  }
  return next;
}

export const socials: Item[] = [
  { id: "tt", platform: "TikTok", username: "@sionseoryuu", external_url: "https://www.tiktok.com/@sionseoryuu", is_active: true, display_order: 1 },
  { id: "yt", platform: "YouTube", username: "@sionseoryuu", external_url: "https://youtube.com/@sionseoryuu", is_active: true, display_order: 2 },
  { id: "ig", platform: "Instagram", username: "@sionseoryuu", external_url: "https://www.instagram.com/sionseoryuu", is_active: true, display_order: 3 },
];

export const defaultDonations: Item[] = [
  {
    id: "sociabuzz",
    name: "Sociabuzz",
    description: "Send a little support to fuel upcoming stories and creative projects.",
    external_url: "https://sociabuzz.com/sionseoryu/tribe",
    is_active: true,
    display_order: 1,
  },
];

export const defaultGallery: Item[] = [
  {
    id: "g-banner",
    title: "Official Banner",
    category: "Official",
    description: "The signature Sion Seoryu official banner artwork featuring crimson lilies and full-body portrait.",
    image_url: "/images/banner.webp",
    alt_text: "Official Sion Seoryu banner with lilies",
    display_order: 1,
    status: "published",
  },
  {
    id: "g-lily",
    title: "Portrait with Lilies",
    category: "Portrait",
    description: "An atmospheric portrait of Sion framed by blooming crimson lilies.",
    image_url: "/images/sion-lily.webp",
    alt_text: "Sion Seoryu portrait with crimson lilies",
    display_order: 2,
    status: "published",
  },
  {
    id: "g-hero",
    title: "Full Body",
    category: "Official",
    description: "Full-body official character design of Sion in classic brown vest and crisp white shirt.",
    image_url: "/images/sion-hero.webp",
    alt_text: "Sion Seoryu full body official artwork",
    display_order: 3,
    status: "published",
  },
  {
    id: "g-chibi",
    title: "Little Sion",
    category: "Chibi",
    description: "A playful miniature edition of Sion captured in chibi form.",
    image_url: "/images/sion-full.webp",
    alt_text: "Little Sion chibi artwork",
    display_order: 4,
    status: "published",
  },
  {
    id: "g-cheerful",
    title: "Cheerful Sion",
    category: "Chibi",
    description: "A bright, expressive smile from Sion in casual jacket attire.",
    image_url: "/images/sion-portrait.webp",
    alt_text: "Cheerful Sion portrait artwork",
    display_order: 5,
    status: "published",
  },
];

export const defaultProducts: Item[] = [
  {
    id: "p-jacket",
    name: "Limited Edition Jacket",
    category: "Apparel",
    description: "Official Sion Seoryu limited edition jacket. Preorder status preserved from the original collection.",
    price: 250000,
    cover_image: "/images/sion-portrait.webp",
    status: "preorder",
    display_order: 1,
  },
];

const fallback: Record<string, Item[]> = {
  social_links: socials,
  donation_platforms: defaultDonations,
  gallery_items: defaultGallery,
  products: defaultProducts,
};

export function safeUrl(u?: string | null): string | undefined {
  if (!u || typeof u !== "string") return undefined;
  const trimmed = u.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("/")) {
    return trimmed;
  }
  return undefined;
}

export function safeExternalUrl(u?: string | null): string | undefined {
  if (!u || typeof u !== "string") return undefined;
  const trimmed = u.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("mailto:")) return trimmed;
  return undefined;
}

// RLS restricts results to public content only.
export async function list(table: string): Promise<{ items: Item[]; note?: string }> {
  if (!url || !key) return { items: fallback[table] ?? [], note: "Database belum dikonfigurasi." };
  try {
    const { data, error } = await createClient(url, key).from(table).select("*");
    if (error || !data) return { items: fallback[table] ?? [], note: "Konten belum bisa dimuat." };
    // Preserve official gallery/social/support fallbacks if the table is completely empty
    if (data.length === 0 && fallback[table]) {
      return { items: fallback[table] };
    }
    return { items: (data as Item[]).map((row) => normalizeRowImages(table, row)) };
  } catch {
    return { items: fallback[table] ?? [], note: "Konten belum bisa dimuat." };
  }
}

export type SectionId = keyof typeof sections;

// Respects saved admin order; any unrecorded section is appended at the end.
export function order(saved: unknown): SectionId[] {
  const ids = Object.keys(sections) as SectionId[];
  const valid = (Array.isArray(saved) ? saved : []).filter((x): x is SectionId => ids.includes(x));
  return [...new Set([...valid, ...ids])];
}

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const sections = {
  about: { title: "About Sion", table: "profiles" },
  portfolio: { title: "Portfolio", table: "portfolio_projects" },
  activities: { title: "Activities", table: "activities" },
  merch: { title: "Merchandise", table: "products" },
  support: { title: "Support Sion", table: "donation_platforms" },
  connect: { title: "Connect", table: "social_links" },
} as const;

export type Item = Record<string, string | null>;

export const socials: Item[] = [
  { id: "tt", platform: "TikTok", external_url: "https://www.tiktok.com/@sionseoryuu" },
  { id: "yt", platform: "YouTube", external_url: "https://youtube.com/@sionseoryuu" },
  { id: "ig", platform: "Instagram", external_url: "https://www.instagram.com/sionseoryuu" },
];
const donate: Item[] = [{ id: "sb", name: "Sociabuzz", external_url: "https://sociabuzz.com/sionseoryu/tribe" }];
const fallback: Record<string, Item[]> = { social_links: socials, donation_platforms: donate };

// RLS membatasi hasil ke konten publik saja.
export async function list(table: string): Promise<{ items: Item[]; note?: string }> {
  if (!url || !key) return { items: fallback[table] ?? [], note: "Database belum dikonfigurasi." };
  const { data, error } = await createClient(url, key).from(table).select("*");
  if (error) return { items: fallback[table] ?? [], note: "Konten belum bisa dimuat." };
  return { items: data as Item[] };
}

export type SectionId = keyof typeof sections;

// Urutan tersimpan dari admin; kategori yang belum tercatat ditaruh di akhir.
export function order(saved: unknown): SectionId[] {
  const ids = Object.keys(sections) as SectionId[];
  const valid = (Array.isArray(saved) ? saved : []).filter((x): x is SectionId => ids.includes(x));
  return [...new Set([...valid, ...ids])];
}

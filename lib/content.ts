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

// RLS membatasi hasil ke konten publik saja.
export async function list(table: string): Promise<{ items: Item[]; note?: string }> {
  if (!url || !key) return { items: [], note: "Database belum dikonfigurasi." };
  const { data, error } = await createClient(url, key).from(table).select("*");
  if (error) return { items: [], note: "Konten belum bisa dimuat." };
  return { items: data as Item[] };
}

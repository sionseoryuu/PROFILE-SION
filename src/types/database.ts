export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteSettings {
  id: number;
  brand_name: string;
  tagline: string;
  site_description: string;
  hero_headline: string;
  hero_subheadline: string;
  hero_description: string;
  whatsapp_number: string;
  instagram_handle: string;
  email: string;
  social_links: SocialLink[];
  rush_order_info: string;
  extra_revision_price: string;
  important_notes: string;
  copyright_text: string;
}

export interface Profile {
  id: number;
  creator_name: string;
  role: string;
  avatar_url: string | null;
  bio: string;
  philosophy: string;
  experience: string;
  skills: string[];
  tools: string[];
}

export interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category_slug: string;
  short_description: string;
  full_description: string;
  thumbnail_url: string | null;
  client_name: string | null;
  project_year: string | null;
  deliverables: string[];
  is_featured: boolean;
  sort_order: number;
}

export type ColorTheme = 'pink' | 'blue' | 'lavender';

export interface ServiceItem {
  id: string;
  name: string;
  icon_name: string;
  description: string;
  highlights: string[];
  starting_price: string;
  color_theme: ColorTheme;
  sort_order: number;
  is_active: boolean;
}

export interface PricingPackage {
  id: string;
  tier: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  estimated_time: string;
  revisions_included: string;
  terms: string;
  is_popular: boolean;
  color_theme: ColorTheme;
  sort_order: number;
  is_active: boolean;
}

export interface PricingAddon {
  id: string;
  name: string;
  price: string;
  description: string;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  avatar_url: string | null;
  review: string;
  rating: number;
  service_purchased: string;
  is_active: boolean;
  sort_order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  service: string | null;
  package_name: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface SiteData {
  settings: SiteSettings;
  profile: Profile;
  categories: PortfolioCategory[];
  projects: PortfolioProject[];
  services: ServiceItem[];
  packages: PricingPackage[];
  addons: PricingAddon[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  source: 'supabase' | 'default';
}

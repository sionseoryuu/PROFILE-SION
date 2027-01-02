'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Settings,
  User,
  Image as ImageIcon,
  Briefcase,
  Tag,
  MessageSquareHeart,
  HelpCircle,
  Inbox,
  LogOut,
  Plus,
  Trash2,
  Save,
  Upload,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Star,
} from 'lucide-react';
import { BunnyLogo } from '@/components/bunny/BunnyLogo';
import { createClient } from '@/lib/supabase/client';
import { DEFAULT_SITE_DATA } from '@/lib/default-data';
import { formatDateId, cn } from '@/lib/utils';
import type {
  ContactMessage,
  FaqItem,
  PortfolioCategory,
  PortfolioProject,
  PricingAddon,
  PricingPackage,
  Profile,
  ServiceItem,
  SiteSettings,
  Testimonial,
} from '@/types/database';

type TabKey =
  | 'settings'
  | 'profile'
  | 'portfolio'
  | 'services'
  | 'pricing'
  | 'testimonials'
  | 'faqs'
  | 'messages';

interface Props {
  userEmail: string;
  initialSettings: SiteSettings | null;
  initialProfile: Profile | null;
  initialCategories: PortfolioCategory[];
  initialProjects: PortfolioProject[];
  initialServices: ServiceItem[];
  initialPackages: PricingPackage[];
  initialAddons: PricingAddon[];
  initialTestimonials: Testimonial[];
  initialFaqs: FaqItem[];
  initialMessages: ContactMessage[];
}

const TABS: { key: TabKey; label: string; icon: typeof Settings }[] = [
  { key: 'settings', label: 'Website', icon: Settings },
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'portfolio', label: 'Portfolio', icon: ImageIcon },
  { key: 'services', label: 'Services', icon: Briefcase },
  { key: 'pricing', label: 'Pricelist', icon: Tag },
  { key: 'testimonials', label: 'Reviews', icon: MessageSquareHeart },
  { key: 'faqs', label: 'FAQ', icon: HelpCircle },
  { key: 'messages', label: 'Inbox', icon: Inbox },
];

export function AdminDashboardClient({
  userEmail,
  initialSettings,
  initialProfile,
  initialCategories,
  initialProjects,
  initialServices,
  initialPackages,
  initialAddons,
  initialTestimonials,
  initialFaqs,
  initialMessages,
}: Props) {
  const router = useRouter();
  const supabase = createClient();

  const [tab, setTab] = useState<TabKey>('settings');
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>(
    initialSettings ?? DEFAULT_SITE_DATA.settings
  );
  const [profile, setProfile] = useState<Profile>(
    initialProfile ?? DEFAULT_SITE_DATA.profile
  );
  const [categories, setCategories] = useState<PortfolioCategory[]>(initialCategories);
  const [projects, setProjects] = useState<PortfolioProject[]>(initialProjects);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [packages, setPackages] = useState<PricingPackage[]>(initialPackages);
  const [addons, setAddons] = useState<PricingAddon[]>(initialAddons);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [faqs, setFaqs] = useState<FaqItem[]>(initialFaqs);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);

  // Quick-add form states
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newProject, setNewProject] = useState({
    title: '',
    category_slug: initialCategories[0]?.slug ?? 'illustration',
    short_description: '',
    full_description: '',
    client_name: '',
    project_year: String(new Date().getFullYear()),
    thumbnail_url: '',
  });
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    starting_price: '[Harga Mulai]',
    highlights: '',
    color_theme: 'pink' as 'pink' | 'blue' | 'lavender',
  });
  const [newPackage, setNewPackage] = useState({
    tier: 'Basic Package',
    name: '',
    price: '[Harga Paket]',
    description: '',
    features: '',
    estimated_time: '[Estimasi]',
    revisions_included: '[Jumlah Revisi]',
    terms: '',
    is_popular: false,
    color_theme: 'blue' as 'pink' | 'blue' | 'lavender',
  });
  const [newAddon, setNewAddon] = useState({
    name: '',
    price: '[Harga Add-on]',
    description: '',
  });
  const [newTestimonial, setNewTestimonial] = useState({
    customer_name: '',
    review: '',
    rating: 5,
    service_purchased: '',
    avatar_url: '',
  });
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' });

  const flash = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  };

  const handleUpload = async (file: File, folder: string): Promise<string | null> => {
    setBusy(true);
    try {
      const ext = file.name.split('.').pop() || 'png';
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage.from('media').upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) throw error;
      const { data } = supabase.storage.from('media').getPublicUrl(path);
      flash('ok', 'Gambar berhasil diunggah ke Supabase Storage.');
      return data.publicUrl;
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Gagal mengunggah gambar.');
      return null;
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const saveSettings = async () => {
    setBusy(true);
    const { error } = await supabase.from('site_settings').upsert({ ...settings, id: 1 });
    setBusy(false);
    if (error) flash('err', error.message);
    else flash('ok', 'Pengaturan website berhasil disimpan!');
  };

  const saveProfile = async () => {
    setBusy(true);
    const { error } = await supabase.from('profile').upsert({ ...profile, id: 1 });
    setBusy(false);
    if (error) flash('err', error.message);
    else flash('ok', 'Profil creator berhasil disimpan!');
  };

  const addCategory = async () => {
    if (!newCategoryName.trim()) return;
    const slug = newCategoryName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-');
    const { data, error } = await supabase
      .from('portfolio_categories')
      .insert({ name: newCategoryName.trim(), slug, sort_order: categories.length + 1 })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setCategories([...categories, data]);
    setNewCategoryName('');
    flash('ok', 'Kategori ditambahkan.');
  };

  const deleteCategory = async (id: string) => {
    const { error } = await supabase.from('portfolio_categories').delete().eq('id', id);
    if (error) return flash('err', 'Kategori masih dipakai proyek atau gagal dihapus.');
    setCategories(categories.filter((c) => c.id !== id));
    flash('ok', 'Kategori dihapus.');
  };

  const addProject = async () => {
    if (!newProject.title.trim()) return flash('err', 'Judul proyek wajib diisi.');
    const { data, error } = await supabase
      .from('portfolio_projects')
      .insert({
        title: newProject.title.trim(),
        category_slug: newProject.category_slug,
        short_description: newProject.short_description,
        full_description: newProject.full_description,
        client_name: newProject.client_name || null,
        project_year: newProject.project_year || null,
        thumbnail_url: newProject.thumbnail_url || null,
        sort_order: projects.length + 1,
      })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setProjects([...projects, data]);
    setNewProject({
      title: '',
      category_slug: categories[0]?.slug ?? 'illustration',
      short_description: '',
      full_description: '',
      client_name: '',
      project_year: String(new Date().getFullYear()),
      thumbnail_url: '',
    });
    flash('ok', 'Proyek portfolio ditambahkan!');
  };

  const deleteProject = async (id: string) => {
    const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setProjects(projects.filter((p) => p.id !== id));
    flash('ok', 'Proyek dihapus.');
  };

  const addService = async () => {
    if (!newService.name.trim()) return flash('err', 'Nama layanan wajib diisi.');
    const { data, error } = await supabase
      .from('services')
      .insert({
        name: newService.name.trim(),
        description: newService.description,
        starting_price: newService.starting_price || '[Harga Mulai]',
        highlights: newService.highlights
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        color_theme: newService.color_theme,
        sort_order: services.length + 1,
        is_active: true,
      })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setServices([...services, data]);
    setNewService({
      name: '',
      description: '',
      starting_price: '[Harga Mulai]',
      highlights: '',
      color_theme: 'pink',
    });
    flash('ok', 'Layanan baru ditambahkan!');
  };

  const deleteService = async (id: string) => {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setServices(services.filter((s) => s.id !== id));
    flash('ok', 'Layanan dihapus.');
  };

  const addPackage = async () => {
    if (!newPackage.name.trim()) return flash('err', 'Nama paket wajib diisi.');
    const { data, error } = await supabase
      .from('pricing_packages')
      .insert({
        ...newPackage,
        features: newPackage.features
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        sort_order: packages.length + 1,
        is_active: true,
      })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setPackages([...packages, data]);
    setNewPackage({
      tier: 'Basic Package',
      name: '',
      price: '[Harga Paket]',
      description: '',
      features: '',
      estimated_time: '[Estimasi]',
      revisions_included: '[Jumlah Revisi]',
      terms: '',
      is_popular: false,
      color_theme: 'blue',
    });
    flash('ok', 'Paket pricelist ditambahkan!');
  };

  const updatePackageField = async (pkg: PricingPackage) => {
    const { error } = await supabase
      .from('pricing_packages')
      .update({
        name: pkg.name,
        price: pkg.price,
        estimated_time: pkg.estimated_time,
        revisions_included: pkg.revisions_included,
        is_popular: pkg.is_popular,
      })
      .eq('id', pkg.id);
    if (error) flash('err', error.message);
    else flash('ok', `Paket ${pkg.tier} diperbarui!`);
  };

  const deletePackage = async (id: string) => {
    const { error } = await supabase.from('pricing_packages').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setPackages(packages.filter((p) => p.id !== id));
    flash('ok', 'Paket dihapus.');
  };

  const addAddon = async () => {
    if (!newAddon.name.trim()) return;
    const { data, error } = await supabase
      .from('pricing_addons')
      .insert({ ...newAddon, sort_order: addons.length + 1 })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setAddons([...addons, data]);
    setNewAddon({ name: '', price: '[Harga Add-on]', description: '' });
    flash('ok', 'Add-on ditambahkan!');
  };

  const deleteAddon = async (id: string) => {
    const { error } = await supabase.from('pricing_addons').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setAddons(addons.filter((a) => a.id !== id));
    flash('ok', 'Add-on dihapus.');
  };

  const addTestimonial = async () => {
    if (!newTestimonial.customer_name.trim() || !newTestimonial.review.trim()) {
      return flash('err', 'Nama klien dan ulasan wajib diisi.');
    }
    const { data, error } = await supabase
      .from('testimonials')
      .insert({
        ...newTestimonial,
        avatar_url: newTestimonial.avatar_url || null,
        is_active: true,
        sort_order: testimonials.length + 1,
      })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setTestimonials([...testimonials, data]);
    setNewTestimonial({
      customer_name: '',
      review: '',
      rating: 5,
      service_purchased: '',
      avatar_url: '',
    });
    flash('ok', 'Testimonial ditambahkan!');
  };

  const deleteTestimonial = async (id: string) => {
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setTestimonials(testimonials.filter((t) => t.id !== id));
    flash('ok', 'Testimonial dihapus.');
  };

  const addFaq = async () => {
    if (!newFaq.question.trim() || !newFaq.answer.trim()) return;
    const { data, error } = await supabase
      .from('faqs')
      .insert({ ...newFaq, is_active: true, sort_order: faqs.length + 1 })
      .select()
      .single();
    if (error) return flash('err', error.message);
    setFaqs([...faqs, data]);
    setNewFaq({ question: '', answer: '' });
    flash('ok', 'FAQ ditambahkan!');
  };

  const deleteFaq = async (id: string) => {
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setFaqs(faqs.filter((f) => f.id !== id));
    flash('ok', 'FAQ dihapus.');
  };

  const toggleMessageRead = async (msg: ContactMessage) => {
    const { error } = await supabase
      .from('contact_messages')
      .update({ is_read: !msg.is_read })
      .eq('id', msg.id);
    if (error) return flash('err', error.message);
    setMessages(messages.map((m) => (m.id === msg.id ? { ...m, is_read: !m.is_read } : m)));
  };

  const deleteMessage = async (id: string) => {
    const { error } = await supabase.from('contact_messages').delete().eq('id', id);
    if (error) return flash('err', error.message);
    setMessages(messages.filter((m) => m.id !== id));
    flash('ok', 'Pesan dihapus.');
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="min-h-screen bg-bunny-cream">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-bunny-blue/35 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BunnyLogo size={34} />
            <div>
              <p className="font-heading font-bold text-base text-bunny-charcoal leading-tight">
                Admin Dashboard
              </p>
              <p className="text-[11px] text-bunny-muted truncate max-w-[180px] sm:max-w-none">
                {userEmail}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-bunny-blue-soft text-bunny-charcoal font-heading font-semibold text-xs hover:bg-bunny-blue transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-bunny-pink-soft text-bunny-charcoal font-heading font-semibold text-xs hover:bg-bunny-pink transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={cn(
                'inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-semibold transition-all',
                tab === key
                  ? 'bg-bunny-charcoal text-white shadow-sm'
                  : 'bg-white border border-bunny-blue/40 text-bunny-muted hover:text-bunny-charcoal'
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
              {key === 'messages' && unreadCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-bunny-pink-deep text-white text-[10px]">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Toast Notification */}
        {notice && (
          <div
            className={cn(
              'mb-5 p-3.5 rounded-2xl text-sm flex items-center gap-2 border',
              notice.type === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            )}
          >
            {notice.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {/* TAB 1: WEBSITE SETTINGS */}
        {tab === 'settings' && (
          <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
            <h2 className="font-heading font-bold text-xl">Pengaturan Website &amp; Kontak</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Nama Brand" value={settings.brand_name} onChange={(v) => setSettings({ ...settings, brand_name: v })} />
              <Field label="Tagline" value={settings.tagline} onChange={(v) => setSettings({ ...settings, tagline: v })} />
              <Field label="Hero Headline" value={settings.hero_headline} onChange={(v) => setSettings({ ...settings, hero_headline: v })} />
              <Field label="Hero Subheadline" value={settings.hero_subheadline} onChange={(v) => setSettings({ ...settings, hero_subheadline: v })} />
              <Field label="WhatsApp (format internasional, mis. 62812...)" value={settings.whatsapp_number} onChange={(v) => setSettings({ ...settings, whatsapp_number: v })} />
              <Field label="Instagram Handle" value={settings.instagram_handle} onChange={(v) => setSettings({ ...settings, instagram_handle: v })} />
              <Field label="Email Kontak" value={settings.email} onChange={(v) => setSettings({ ...settings, email: v })} />
              <Field label="Harga Revisi Tambahan" value={settings.extra_revision_price} onChange={(v) => setSettings({ ...settings, extra_revision_price: v })} />
              <Field label="Copyright Footer" value={settings.copyright_text} onChange={(v) => setSettings({ ...settings, copyright_text: v })} />
            </div>
            <TextArea label="Deskripsi SEO / Footer" value={settings.site_description} onChange={(v) => setSettings({ ...settings, site_description: v })} />
            <TextArea label="Deskripsi Singkat Hero" value={settings.hero_description} onChange={(v) => setSettings({ ...settings, hero_description: v })} />
            <TextArea label="Informasi Rush Order" value={settings.rush_order_info} onChange={(v) => setSettings({ ...settings, rush_order_info: v })} />
            <TextArea label="Catatan Penting Pricelist" value={settings.important_notes} onChange={(v) => setSettings({ ...settings, important_notes: v })} />
            <button
              type="button"
              onClick={saveSettings}
              disabled={busy}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bunny-charcoal text-white font-heading font-semibold text-sm hover:bg-bunny-charcoal/90"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Pengaturan</span>
            </button>
          </div>
        )}

        {/* TAB 2: PROFILE */}
        {tab === 'profile' && (
          <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
            <h2 className="font-heading font-bold text-xl">Profil Creator (About Me)</h2>
            <div className="flex flex-wrap items-center gap-4">
              {profile.avatar_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.avatar_url} alt="Avatar" className="w-20 h-20 rounded-full object-cover border-2 border-bunny-pink" />
              )}
              <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-bunny-pink-soft text-bunny-charcoal font-heading font-semibold text-xs cursor-pointer hover:bg-bunny-pink">
                <Upload className="w-4 h-4" />
                <span>Upload Avatar</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const url = await handleUpload(f, 'avatars');
                    if (url) setProfile({ ...profile, avatar_url: url });
                  }}
                />
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Nama Creator" value={profile.creator_name} onChange={(v) => setProfile({ ...profile, creator_name: v })} />
              <Field label="Role / Profesi" value={profile.role} onChange={(v) => setProfile({ ...profile, role: v })} />
              <Field label="Pengalaman Kerja" value={profile.experience} onChange={(v) => setProfile({ ...profile, experience: v })} />
              <Field
                label="Skills (pisahkan dengan koma)"
                value={profile.skills.join(', ')}
                onChange={(v) => setProfile({ ...profile, skills: v.split(',').map((s) => s.trim()).filter(Boolean) })}
              />
              <Field
                label="Software / Tools (pisahkan dengan koma)"
                value={profile.tools.join(', ')}
                onChange={(v) => setProfile({ ...profile, tools: v.split(',').map((s) => s.trim()).filter(Boolean) })}
              />
            </div>
            <TextArea label="Personal Introduction / Bio" value={profile.bio} onChange={(v) => setProfile({ ...profile, bio: v })} />
            <TextArea label="Creative Philosophy" value={profile.philosophy} onChange={(v) => setProfile({ ...profile, philosophy: v })} />
            <button
              type="button"
              onClick={saveProfile}
              disabled={busy}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bunny-charcoal text-white font-heading font-semibold text-sm"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Profil</span>
            </button>
          </div>
        )}

        {/* TAB 3: PORTFOLIO */}
        {tab === 'portfolio' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card">
              <h2 className="font-heading font-bold text-lg mb-3">Kategori Portfolio</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((cat) => (
                  <span
                    key={cat.id}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bunny-blue-soft text-xs font-semibold"
                  >
                    {cat.name}
                    <button type="button" onClick={() => deleteCategory(cat.id)} className="text-rose-500 hover:text-rose-700">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2 max-w-md">
                <input
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Nama kategori baru"
                  className="flex-1 px-4 py-2 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm"
                />
                <button
                  type="button"
                  onClick={addCategory}
                  className="px-4 py-2 rounded-2xl bg-bunny-charcoal text-white text-xs font-heading font-semibold inline-flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Tambah Proyek Baru</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Judul Proyek" value={newProject.title} onChange={(v) => setNewProject({ ...newProject, title: v })} />
                <div>
                  <label className="block text-xs font-heading font-semibold mb-1">Kategori</label>
                  <select
                    value={newProject.category_slug}
                    onChange={(e) => setNewProject({ ...newProject, category_slug: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <Field label="Nama Klien" value={newProject.client_name} onChange={(v) => setNewProject({ ...newProject, client_name: v })} />
                <Field label="Tahun" value={newProject.project_year} onChange={(v) => setNewProject({ ...newProject, project_year: v })} />
              </div>
              <TextArea label="Deskripsi Singkat" value={newProject.short_description} onChange={(v) => setNewProject({ ...newProject, short_description: v })} />
              <TextArea label="Deskripsi Lengkap" value={newProject.full_description} onChange={(v) => setNewProject({ ...newProject, full_description: v })} />
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bunny-pink-soft text-xs font-heading font-semibold cursor-pointer">
                  <Upload className="w-4 h-4" /> Upload Thumbnail
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await handleUpload(f, 'portfolio');
                      if (url) setNewProject({ ...newProject, thumbnail_url: url });
                    }}
                  />
                </label>
                {newProject.thumbnail_url && <span className="text-xs text-emerald-700">Gambar siap disimpan!</span>}
              </div>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bunny-charcoal text-white text-sm font-heading font-semibold"
              >
                <Plus className="w-4 h-4" /> Simpan Proyek
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((p) => (
                <div key={p.id} className="rounded-3xl bg-white border border-bunny-blue/35 p-4 flex flex-col justify-between">
                  <div>
                    {p.thumbnail_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.thumbnail_url} alt={p.title} className="w-full h-36 object-cover rounded-2xl mb-3" />
                    )}
                    <p className="font-heading font-bold text-base">{p.title}</p>
                    <p className="text-xs text-bunny-muted mt-1">{p.category_slug}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteProject(p.id)}
                    className="mt-4 self-end inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {tab === 'services' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Tambah Layanan Baru</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Nama Layanan" value={newService.name} onChange={(v) => setNewService({ ...newService, name: v })} />
                <Field label="Harga Mulai" value={newService.starting_price} onChange={(v) => setNewService({ ...newService, starting_price: v })} />
                <Field label="Keunggulan (pisahkan dengan koma)" value={newService.highlights} onChange={(v) => setNewService({ ...newService, highlights: v })} />
                <div>
                  <label className="block text-xs font-heading font-semibold mb-1">Warna Kartu</label>
                  <select
                    value={newService.color_theme}
                    onChange={(e) => setNewService({ ...newService, color_theme: e.target.value as 'pink' | 'blue' | 'lavender' })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm"
                  >
                    <option value="pink">Pastel Pink</option>
                    <option value="blue">Pastel Sky Blue</option>
                    <option value="lavender">Soft Lavender</option>
                  </select>
                </div>
              </div>
              <TextArea label="Deskripsi Layanan" value={newService.description} onChange={(v) => setNewService({ ...newService, description: v })} />
              <button
                type="button"
                onClick={addService}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bunny-charcoal text-white text-sm font-heading font-semibold"
              >
                <Plus className="w-4 h-4" /> Tambah Layanan
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s.id} className="rounded-3xl bg-white border border-bunny-blue/35 p-5 flex justify-between gap-4">
                  <div>
                    <p className="font-heading font-bold text-base">{s.name}</p>
                    <p className="text-xs text-bunny-pink-deep font-semibold mt-0.5">{s.starting_price}</p>
                    <p className="text-xs text-bunny-muted mt-1">{s.description}</p>
                  </div>
                  <button type="button" onClick={() => deleteService(s.id)} className="text-rose-500 hover:text-rose-700 self-start">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: PRICELIST */}
        {tab === 'pricing' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Edit Cepat Paket Pricelist</h2>
              {packages.map((pkg) => (
                <div key={pkg.id} className="p-4 rounded-2xl bg-bunny-cream border border-bunny-blue/30 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <div className="md:col-span-2">
                    <Field label="Nama Paket" value={pkg.name} onChange={(v) => setPackages(packages.map((x) => x.id === pkg.id ? { ...x, name: v } : x))} />
                  </div>
                  <div className="md:col-span-3">
                    <Field label="Harga" value={pkg.price} onChange={(v) => setPackages(packages.map((x) => x.id === pkg.id ? { ...x, price: v } : x))} />
                  </div>
                  <div className="md:col-span-2">
                    <Field label="Estimasi" value={pkg.estimated_time} onChange={(v) => setPackages(packages.map((x) => x.id === pkg.id ? { ...x, estimated_time: v } : x))} />
                  </div>
                  <div className="md:col-span-2">
                    <Field label="Revisi" value={pkg.revisions_included} onChange={(v) => setPackages(packages.map((x) => x.id === pkg.id ? { ...x, revisions_included: v } : x))} />
                  </div>
                  <div className="md:col-span-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPackages(packages.map((x) => x.id === pkg.id ? { ...x, is_popular: !x.is_popular } : x))}
                      className={cn(
                        'px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1',
                        pkg.is_popular ? 'bg-bunny-pink text-bunny-charcoal' : 'bg-white border border-bunny-blue/40 text-bunny-muted'
                      )}
                    >
                      <Star className="w-3.5 h-3.5" /> Popular
                    </button>
                    <button
                      type="button"
                      onClick={() => updatePackageField(pkg)}
                      className="px-3 py-2 rounded-xl bg-bunny-charcoal text-white text-xs font-semibold"
                    >
                      Save
                    </button>
                    <button type="button" onClick={() => deletePackage(pkg.id)} className="p-2 text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Tambah Paket Baru</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field label="Tier (mis. Basic Package)" value={newPackage.tier} onChange={(v) => setNewPackage({ ...newPackage, tier: v })} />
                <Field label="Nama Paket" value={newPackage.name} onChange={(v) => setNewPackage({ ...newPackage, name: v })} />
                <Field label="Harga" value={newPackage.price} onChange={(v) => setNewPackage({ ...newPackage, price: v })} />
                <Field label="Estimasi" value={newPackage.estimated_time} onChange={(v) => setNewPackage({ ...newPackage, estimated_time: v })} />
                <Field label="Revisi" value={newPackage.revisions_included} onChange={(v) => setNewPackage({ ...newPackage, revisions_included: v })} />
              </div>
              <TextArea label="Fasilitas (satu per baris)" value={newPackage.features} onChange={(v) => setNewPackage({ ...newPackage, features: v })} />
              <TextArea label="Deskripsi" value={newPackage.description} onChange={(v) => setNewPackage({ ...newPackage, description: v })} />
              <button
                type="button"
                onClick={addPackage}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bunny-charcoal text-white text-sm font-heading font-semibold"
              >
                <Plus className="w-4 h-4" /> Tambah Paket
              </button>
            </div>

            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Add-On Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Field label="Nama Add-on" value={newAddon.name} onChange={(v) => setNewAddon({ ...newAddon, name: v })} />
                <Field label="Harga" value={newAddon.price} onChange={(v) => setNewAddon({ ...newAddon, price: v })} />
                <Field label="Deskripsi" value={newAddon.description} onChange={(v) => setNewAddon({ ...newAddon, description: v })} />
              </div>
              <button type="button" onClick={addAddon} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-bunny-charcoal text-white text-xs font-heading font-semibold">
                <Plus className="w-3.5 h-3.5" /> Tambah Add-on
              </button>
              <div className="divide-y divide-bunny-blue/20 pt-2">
                {addons.map((a) => (
                  <div key={a.id} className="py-2.5 flex items-center justify-between text-sm">
                    <div>
                      <span className="font-semibold">{a.name}</span> — <span className="text-bunny-pink-deep font-semibold">{a.price}</span>
                    </div>
                    <button type="button" onClick={() => deleteAddon(a.id)} className="text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: TESTIMONIALS */}
        {tab === 'testimonials' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Tambah Testimonial</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Field label="Nama Klien" value={newTestimonial.customer_name} onChange={(v) => setNewTestimonial({ ...newTestimonial, customer_name: v })} />
                <Field label="Layanan yang Dibeli" value={newTestimonial.service_purchased} onChange={(v) => setNewTestimonial({ ...newTestimonial, service_purchased: v })} />
                <Field label="Rating (1-5)" value={String(newTestimonial.rating)} onChange={(v) => setNewTestimonial({ ...newTestimonial, rating: Math.min(5, Math.max(1, Number(v) || 5)) })} />
              </div>
              <TextArea label="Review" value={newTestimonial.review} onChange={(v) => setNewTestimonial({ ...newTestimonial, review: v })} />
              <button type="button" onClick={addTestimonial} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bunny-charcoal text-white text-sm font-heading font-semibold">
                <Plus className="w-4 h-4" /> Tambah Testimonial
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="rounded-3xl bg-white border border-bunny-blue/35 p-5 flex justify-between gap-3">
                  <div>
                    <p className="font-heading font-bold">{t.customer_name} ({t.rating}★)</p>
                    <p className="text-xs text-bunny-pink-deep">{t.service_purchased}</p>
                    <p className="text-sm text-bunny-muted mt-1">{t.review}</p>
                  </div>
                  <button type="button" onClick={() => deleteTestimonial(t.id)} className="text-rose-500 self-start">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: FAQ */}
        {tab === 'faqs' && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-white border border-bunny-blue/35 p-6 shadow-card space-y-4">
              <h2 className="font-heading font-bold text-lg">Tambah FAQ</h2>
              <Field label="Pertanyaan" value={newFaq.question} onChange={(v) => setNewFaq({ ...newFaq, question: v })} />
              <TextArea label="Jawaban" value={newFaq.answer} onChange={(v) => setNewFaq({ ...newFaq, answer: v })} />
              <button type="button" onClick={addFaq} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-bunny-charcoal text-white text-sm font-heading font-semibold">
                <Plus className="w-4 h-4" /> Tambah FAQ
              </button>
            </div>
            <div className="space-y-3">
              {faqs.map((f) => (
                <div key={f.id} className="rounded-3xl bg-white border border-bunny-blue/35 p-5 flex justify-between gap-4">
                  <div>
                    <p className="font-heading font-bold text-sm">{f.question}</p>
                    <p className="text-xs text-bunny-muted mt-1">{f.answer}</p>
                  </div>
                  <button type="button" onClick={() => deleteFaq(f.id)} className="text-rose-500 self-start">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: CONTACT MESSAGES INBOX */}
        {tab === 'messages' && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="rounded-3xl bg-white border border-bunny-blue/35 p-10 text-center text-bunny-muted text-sm">
                Belum ada pesan masuk dari form kontak.
              </div>
            ) : (
              messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    'rounded-3xl border p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4',
                    m.is_read ? 'bg-white border-bunny-blue/25' : 'bg-bunny-pink-soft/55 border-bunny-pink'
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-heading font-bold text-bunny-charcoal">{m.name}</span>
                      <span className="text-xs text-bunny-muted">({m.email})</span>
                      {!m.is_read && (
                        <span className="px-2 py-0.5 rounded-full bg-bunny-pink-deep text-white text-[10px] font-bold">
                          BARU
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-bunny-muted mb-2">
                      {formatDateId(m.created_at)}
                      {m.service ? ` • ${m.service}` : ''}
                      {m.package_name ? ` • ${m.package_name}` : ''}
                    </p>
                    <p className="text-sm text-bunny-charcoal whitespace-pre-wrap">{m.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleMessageRead(m)}
                      className="px-3 py-1.5 rounded-full bg-bunny-blue-soft text-xs font-semibold text-bunny-charcoal"
                    >
                      {m.is_read ? 'Tandai Belum Dibaca' : 'Tandai Dibaca'}
                    </button>
                    <button type="button" onClick={() => deleteMessage(m.id)} className="p-2 text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-heading font-semibold text-bunny-charcoal mb-1">
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-2xl bg-bunny-cream border border-bunny-blue/40 text-sm focus:outline-none focus:ring-2 focus:ring-bunny-pink resize-y"
      />
    </div>
  );
}

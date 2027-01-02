import type { SiteData } from '@/types/database';

/**
 * Fallback placeholder data used when Supabase environment variables
 * are not yet configured or tables are empty.
 * Zero invented prices — all prices use editable placeholder text.
 */
export const DEFAULT_SITE_DATA: SiteData = {
  source: 'default',
  settings: {
    id: 1,
    brand_name: 'Bunny Studio',
    tagline: 'Pastel Creative Studio',
    site_description:
      'Portofolio profesional, katalog layanan, dan pricelist dengan identitas visual Cute Bunny pastel biru & pink.',
    hero_headline: 'Little Ideas, Big Creations!',
    hero_subheadline:
      "Welcome to my creative space! Explore my works, discover my services, and let's create something wonderful together.",
    hero_description:
      'Ruang kreatif untuk mengubah ide kecil menjadi karya visual yang hangat, modern, kawaii, dan siap mendukung brand maupun proyek personal Anda.',
    whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '',
    instagram_handle: '@bunnystudio.placeholder',
    email: 'hello@bunnystudio.example',
    social_links: [
      { label: 'Instagram', url: 'https://instagram.com' },
      { label: 'Behance', url: 'https://behance.net' },
      { label: 'TikTok', url: 'https://tiktok.com' },
    ],
    rush_order_info:
      'Tersedia opsi pengerjaan lebih cepat (rush order) sesuai ketersediaan slot. Informasi biaya tambahan dapat diatur melalui Admin Dashboard.',
    extra_revision_price: '[Placeholder Harga Revisi Tambahan]',
    important_notes:
      'Seluruh nominal harga, estimasi waktu, dan contoh review merupakan placeholder hingga diperbarui melalui Admin Dashboard.',
    copyright_text: '© Bunny Studio. Made with pastel love.',
  },
  profile: {
    id: 1,
    creator_name: '[Nama Creator]',
    role: 'Illustrator & Visual Designer',
    avatar_url: null,
    bio: 'Halo! Ganti perkenalan ini melalui Admin Dashboard untuk menceritakan latar belakang, keahlian utama, serta gaya desain yang Anda tawarkan kepada klien.',
    philosophy:
      'Estetika yang menggemaskan tetap bisa tampil bersih, fungsional, dan profesional — setiap detail dirancang agar audiens langsung jatuh hati.',
    experience: '[Placeholder Pengalaman Kerja / Tahun Aktif]',
    skills: [
      'Cute Character Illustration',
      'Brand Identity',
      'Social Media Design',
      'UI & Web Visuals',
      'Sticker & Packaging Art',
    ],
    tools: ['Procreate', 'Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Blender'],
  },
  categories: [
    { id: 'cat-illustration', name: 'Illustration', slug: 'illustration', sort_order: 1 },
    { id: 'cat-branding', name: 'Branding', slug: 'branding', sort_order: 2 },
    { id: 'cat-social', name: 'Social Media', slug: 'social-media', sort_order: 3 },
    { id: 'cat-merch', name: 'Merch & Sticker', slug: 'merch-sticker', sort_order: 4 },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Pastel Mascot Series',
      category_slug: 'illustration',
      short_description:
        'Rangkaian ilustrasi karakter kelinci pastel untuk kebutuhan identitas brand dan landing page.',
      full_description:
        'Contoh studi kasus untuk kategori Illustration. Melalui Admin Dashboard Anda dapat mengganti gambar, judul, nama klien, dan cerita proses kreatif proyek ini.',
      thumbnail_url: null,
      client_name: '[Nama Klien]',
      project_year: '2027',
      deliverables: ['Hero Mascot Illustration', 'Pose Sheet (4 poses)', 'PNG & SVG Files'],
      is_featured: true,
      sort_order: 1,
    },
    {
      id: 'proj-2',
      title: 'Soft Bakery Brand Kit',
      category_slug: 'branding',
      short_description:
        'Identitas visual lengkap dengan palet biru-pink pastel, logo ramah, dan panduan tipografi.',
      full_description:
        'Contoh studi kasus kategori Branding. Jelaskan tantangan klien, arah desain, serta dampak visual setelah rebranding.',
      thumbnail_url: null,
      client_name: '[Nama Klien]',
      project_year: '2027',
      deliverables: ['Primary & Submark Logo', 'Color Palette', 'Mini Brand Guide'],
      is_featured: true,
      sort_order: 2,
    },
    {
      id: 'proj-3',
      title: 'Kawaii Feed Template Set',
      category_slug: 'social-media',
      short_description:
        'Koleksi template konten media sosial modular yang konsisten dan siap pakai untuk promosi.',
      full_description:
        'Contoh proyek Social Media. Perbarui deskripsi dan unggah pratinjau grid feed asli Anda melalui Supabase Storage di halaman Admin.',
      thumbnail_url: null,
      client_name: '[Nama Klien]',
      project_year: '2026',
      deliverables: ['12 Feed Templates', '6 Story Covers', 'Editable Source'],
      is_featured: false,
      sort_order: 3,
    },
    {
      id: 'proj-4',
      title: 'Bunny Die-Cut Sticker Pack',
      category_slug: 'merch-sticker',
      short_description:
        'Seri stiker karakter ekspresif siap cetak maupun untuk aset digital aplikasi pesan.',
      full_description:
        'Contoh proyek Merch & Sticker. Tampilkan foto hasil cetak atau mockup stiker Anda untuk menarik minat klien baru.',
      thumbnail_url: null,
      client_name: '[Nama Klien]',
      project_year: '2026',
      deliverables: ['10 Die-Cut Stickers', 'CMYK Print PDF', 'Transparent PNG Pack'],
      is_featured: false,
      sort_order: 4,
    },
  ],
  services: [
    {
      id: 'srv-1',
      name: 'Custom Illustration',
      icon_name: 'Palette',
      description:
        'Ilustrasi karakter, maskot, atau artwork pastel khusus yang mencerminkan kepribadian brand Anda.',
      highlights: ['Gaya kawaii & elegan', 'Resolusi tinggi siap pakai', 'Opsi lisensi komersial'],
      starting_price: '[Harga Mulai]',
      color_theme: 'pink',
      sort_order: 1,
      is_active: true,
    },
    {
      id: 'srv-2',
      name: 'Brand Identity',
      icon_name: 'Sparkles',
      description:
        'Logo, sistem warna, tipografi, dan panduan visual agar brand tampil konsisten serta profesional.',
      highlights: ['Konsep orisinal', 'Mini brand guideline', 'Format digital & cetak'],
      starting_price: '[Harga Mulai]',
      color_theme: 'blue',
      sort_order: 2,
      is_active: true,
    },
    {
      id: 'srv-3',
      name: 'Social Media Kit',
      icon_name: 'LayoutGrid',
      description:
        'Template feed, story, dan highlight cover yang rapi, selaras dengan warna brand, dan mudah digunakan.',
      highlights: ['Modular & editable', 'Optimasi layar mobile', 'Konsisten secara visual'],
      starting_price: '[Harga Mulai]',
      color_theme: 'lavender',
      sort_order: 3,
      is_active: true,
    },
    {
      id: 'srv-4',
      name: 'Sticker & Merch Art',
      icon_name: 'Heart',
      description:
        'Desain stiker, packaging, keychain, dan kartu ucapan lucu yang siap naik cetak.',
      highlights: ['Siap cetak CMYK', 'Garis potong presisi', 'Mockup preview'],
      starting_price: '[Harga Mulai]',
      color_theme: 'pink',
      sort_order: 4,
      is_active: true,
    },
  ],
  packages: [
    {
      id: 'pkg-basic',
      tier: 'Basic Package',
      name: 'Starter Pastel',
      price: '[Harga Paket Basic]',
      description: 'Ideal untuk proyek personal atau kebutuhan awal yang ringkas dan fokus.',
      features: [
        '1 konsep utama',
        'File akhir PNG & JPG resolusi tinggi',
        'Palet warna sesuai referensi',
        'Pengiriman melalui cloud link',
      ],
      estimated_time: '[Estimasi Basic]',
      revisions_included: '[Jumlah Revisi Basic]',
      terms: 'Harga, estimasi pengerjaan, dan batas revisi merupakan placeholder — ubah melalui Admin Dashboard.',
      is_popular: false,
      color_theme: 'blue',
      sort_order: 1,
      is_active: true,
    },
    {
      id: 'pkg-standard',
      tier: 'Standard Package',
      name: 'Sweet Studio',
      price: '[Harga Paket Standard]',
      description: 'Pilihan favorit kreator & UMKM untuk paket aset lebih lengkap plus file sumber.',
      features: [
        '2 opsi konsep awal',
        'File PNG, JPG & PDF siap pakai',
        'Penyesuaian palet & detail',
        'File sumber (source file)',
        'Diskusi progres prioritas',
      ],
      estimated_time: '[Estimasi Standard]',
      revisions_included: '[Jumlah Revisi Standard]',
      terms: 'Label "Most Popular" dikendalikan dari toggle admin dan tidak mengikat sebelum Anda menentukan paket unggulan.',
      is_popular: true,
      color_theme: 'pink',
      sort_order: 2,
      is_active: true,
    },
    {
      id: 'pkg-premium',
      tier: 'Premium Package',
      name: 'Dreamy Complete',
      price: '[Harga Paket Premium]',
      description: 'Solusi menyeluruh untuk kebutuhan komersial, kampanye, dan identitas visual lengkap.',
      features: [
        '3 konsep & eksplorasi gaya',
        'Seluruh format file digital & cetak',
        'Commercial use license',
        'Mini brand usage guide',
        'Dukungan purna jual',
      ],
      estimated_time: '[Estimasi Premium]',
      revisions_included: '[Jumlah Revisi Premium]',
      terms: 'Aturan pembayaran DP/pelunasan dan lisensi komersial dapat diubah kapan saja melalui Admin Dashboard.',
      is_popular: false,
      color_theme: 'lavender',
      sort_order: 3,
      is_active: true,
    },
  ],
  addons: [
    {
      id: 'addon-1',
      name: 'Extra Revision',
      price: '[Harga Add-on]',
      description: 'Tambahan revisi di luar kuota yang sudah termasuk dalam paket.',
      sort_order: 1,
    },
    {
      id: 'addon-2',
      name: 'Commercial License',
      price: '[Harga Add-on]',
      description: 'Hak penggunaan karya untuk promosi berbayar maupun produksi merchandise.',
      sort_order: 2,
    },
    {
      id: 'addon-3',
      name: 'Editable Source File',
      price: '[Harga Add-on]',
      description: 'File kerja asli (AI, PSD, Procreate, atau Figma) untuk kebutuhan edit lanjutan.',
      sort_order: 3,
    },
    {
      id: 'addon-4',
      name: 'Rush Order Priority',
      price: '[Harga Add-on]',
      description: 'Prioritas antrean dengan waktu pengerjaan lebih singkat sesuai slot.',
      sort_order: 4,
    },
  ],
  testimonials: [
    {
      id: 'testi-1',
      customer_name: '[Nama Klien 1 — Placeholder]',
      avatar_url: null,
      review: 'Contoh ulasan pelanggan. Ganti dengan pengalaman nyata klien Anda melalui Admin Dashboard.',
      rating: 5,
      service_purchased: 'Custom Illustration',
      is_active: true,
      sort_order: 1,
    },
    {
      id: 'testi-2',
      customer_name: '[Nama Klien 2 — Placeholder]',
      avatar_url: null,
      review: 'Placeholder testimoni kedua. Anda bisa menambahkan rating, avatar, dan layanan yang dipesan.',
      rating: 5,
      service_purchased: 'Brand Identity',
      is_active: true,
      sort_order: 2,
    },
    {
      id: 'testi-3',
      customer_name: '[Nama Klien 3 — Placeholder]',
      avatar_url: null,
      review: 'Placeholder testimoni ketiga untuk pratinjau carousel responsif di smartphone, tablet, dan desktop.',
      rating: 5,
      service_purchased: 'Social Media Kit',
      is_active: true,
      sort_order: 3,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Bagaimana cara melakukan pemesanan?',
      answer:
        'Pilih layanan dan paket di bagian Pricelist, lalu klik tombol Order Now untuk diarahkan ke WhatsApp dengan pesan terformat otomatis atau kirimkan detail melalui form Contact.',
      sort_order: 1,
      is_active: true,
    },
    {
      id: 'faq-2',
      question: 'Bagaimana sistem pembayaran?',
      answer:
        'Sistem pembayaran (DP, pelunasan, serta rekening atau e-wallet yang diterima) dapat disesuaikan langsung melalui Admin Dashboard.',
      sort_order: 2,
      is_active: true,
    },
    {
      id: 'faq-3',
      question: 'Berapa lama proses pengerjaan?',
      answer:
        'Durasi pengerjaan bergantung pada paket yang dipilih dan antrean slot. Estimasi masing-masing paket tercantum jelas pada bagian Pricelist.',
      sort_order: 3,
      is_active: true,
    },
    {
      id: 'faq-4',
      question: 'Apakah tersedia revisi?',
      answer:
        'Tersedia! Setiap paket memiliki kuota revisi minor sesuai ketentuan. Jika perlu tambahan revisi, Anda dapat menambahkan add-on Extra Revision.',
      sort_order: 4,
      is_active: true,
    },
    {
      id: 'faq-5',
      question: 'Apakah menerima custom request?',
      answer:
        'Tentu! Sampaikan ide, jumlah aset, dan referensi visual melalui form kontak atau WhatsApp agar kami bisa menyiapkan penawaran khusus.',
      sort_order: 5,
      is_active: true,
    },
    {
      id: 'faq-6',
      question: 'Bagaimana cara menghubungi creator?',
      answer:
        'Anda bisa langsung menghubungi melalui tombol WhatsApp, DM Instagram, email, atau mengisi form kontak di bagian bawah halaman.',
      sort_order: 6,
      is_active: true,
    },
  ],
};

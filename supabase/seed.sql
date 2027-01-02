-- ============================================================================
-- CUTE BUNNY PORTFOLIO & PRICELIST — INITIAL PLACEHOLDER SEED DATA
-- Jalankan setelah supabase/schema.sql
-- Semua harga & data konten adalah placeholder yang siap diubah via /admin
-- ============================================================================

insert into public.site_settings (
  id, brand_name, tagline, site_description,
  hero_headline, hero_subheadline, hero_description,
  whatsapp_number, instagram_handle, email,
  social_links, rush_order_info, extra_revision_price, important_notes, copyright_text
) values (
  1,
  'Bunny Studio',
  'Pastel Creative Studio',
  'Portofolio profesional, katalog layanan, dan pricelist dengan identitas visual Cute Bunny pastel biru & pink.',
  'Little Ideas, Big Creations!',
  'Welcome to my creative space! Explore my works, discover my services, and let''s create something wonderful together.',
  'Membantu brand, kreator, dan bisnis Anda tampil menggemaskan, modern, dan profesional melalui desain visual yang penuh perhatian pada detail.',
  '',
  '@bunnystudio.placeholder',
  'hello@bunnystudio.example',
  '[{"label":"Instagram","url":"https://instagram.com"},{"label":"Behance","url":"https://behance.net"},{"label":"TikTok","url":"https://tiktok.com"}]'::jsonb,
  'Tersedia opsi pengerjaan lebih cepat sesuai ketersediaan slot. Biaya tambahan rush order dapat diatur melalui Admin Dashboard.',
  '[Placeholder Harga Revisi Tambahan]',
  'Semua nominal harga, estimasi, dan ketentuan layanan adalah placeholder hingga data sebenarnya dimasukkan melalui Admin Dashboard.',
  '© Bunny Studio. Made with pastel love.'
) on conflict (id) do nothing;

insert into public.profile (
  id, creator_name, role, avatar_url, bio, philosophy, experience, skills, tools
) values (
  1,
  '[Nama Creator]',
  'Illustrator & Visual Designer',
  null,
  'Halo! Ganti biodata ini melalui Admin Dashboard untuk memperkenalkan diri, perjalanan kreatif, dan jenis proyek yang paling Anda sukai.',
  'Bagi saya, estetika yang lucu dan profesional bisa berjalan beriringan: bersih, mudah dipahami, dan meninggalkan senyum bagi setiap orang yang melihatnya.',
  '[Placeholder Pengalaman Kerja / Tahun Aktif]',
  array['Cute Character Illustration', 'Brand Identity', 'Social Media Design', 'UI & Web Visuals', 'Packaging & Sticker Art'],
  array['Procreate', 'Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Blender']
) on conflict (id) do nothing;

insert into public.portfolio_categories (name, slug, sort_order) values
  ('Illustration', 'illustration', 1),
  ('Branding', 'branding', 2),
  ('Social Media', 'social-media', 3),
  ('Merch & Sticker', 'merch-sticker', 4)
on conflict (slug) do nothing;

insert into public.portfolio_projects (
  title, category_slug, short_description, full_description, thumbnail_url, client_name, project_year, deliverables, is_featured, sort_order
) values
  (
    'Placeholder Project — Pastel Mascot Series',
    'illustration',
    'Rangkaian ilustrasi karakter kelinci pastel untuk identitas visual brand kreatif.',
    'Deskripsi lengkap proyek ini dapat Anda ganti melalui Admin Dashboard. Jelaskan konsep awal, proses eksplorasi warna biru & pink pastel, serta hasil akhir yang diterima klien.',
    null,
    '[Nama Klien]',
    '2027',
    array['Hero Mascot Illustration', 'Pose Sheet (4 poses)', 'High-res PNG & SVG'],
    true,
    1
  ),
  (
    'Placeholder Project — Soft Bakery Brand Kit',
    'branding',
    'Paket identitas visual dengan nuansa lembut, tipografi bulat, dan ikonografi ramah.',
    'Ganti detail proyek ini dari dashboard admin untuk menampilkan studi kasus branding terbaik Anda lengkap dengan gambar hasil karya.',
    null,
    '[Nama Klien]',
    '2027',
    array['Primary & Secondary Logo', 'Color Palette Guide', 'Typography System'],
    true,
    2
  ),
  (
    'Placeholder Project — Kawaii Feed Template',
    'social-media',
    'Set template konten media sosial modular yang konsisten dan mudah diedit.',
    'Proyek contoh untuk kategori Social Media. Perbarui deskripsi, gambar thumbnail, serta daftar output sesuai proyek asli Anda.',
    null,
    '[Nama Klien]',
    '2026',
    array['12 Feed Templates', '6 Story Highlights', 'Editable Source File'],
    false,
    3
  ),
  (
    'Placeholder Project — Bunny Sticker Pack',
    'merch-sticker',
    'Koleksi stiker karakter ekspresif siap cetak dan siap dipakai di aplikasi chat.',
    'Tampilkan proyek merchandise, stiker, atau packaging lucu Anda di sini dengan foto berkualitas tinggi dari Supabase Storage.',
    null,
    '[Nama Klien]',
    '2026',
    array['10 Die-Cut Stickers', 'Print-Ready CMYK PDF', 'Transparent PNG Pack'],
    false,
    4
  );

insert into public.services (
  name, icon_name, description, highlights, starting_price, color_theme, sort_order, is_active
) values
  (
    'Custom Illustration',
    'Palette',
    'Ilustrasi karakter, maskot, atau artwork pastel yang dirancang khusus mengikuti cerita brand Anda.',
    array['Gaya cute & profesional', 'File resolusi tinggi', 'Opsi lisensi komersial'],
    '[Harga Mulai]',
    'pink',
    1,
    true
  ),
  (
    'Brand Identity',
    'Sparkles',
    'Logo, palet warna, tipografi, dan panduan visual agar bisnis tampil konsisten di semua platform.',
    array['Konsep orisinal', 'Mini brand guideline', 'Format siap cetak & digital'],
    '[Harga Mulai]',
    'blue',
    2,
    true
  ),
  (
    'Social Media Kit',
    'LayoutGrid',
    'Desain feed, story, dan highlight cover yang rapi, menarik perhatian, dan mudah digunakan ulang.',
    array['Template modular', 'Konsisten dengan brand', 'Optimasi rasio mobile'],
    '[Harga Mulai]',
    'lavender',
    3,
    true
  ),
  (
    'Sticker & Merch Art',
    'Heart',
    'Desain stiker, keychain, packaging, atau kartu ucapan dengan nuansa kawaii yang siap produksi.',
    array['Siap cetak CMYK', 'Garis potong rapi', 'Mockup preview'],
    '[Harga Mulai]',
    'pink',
    4,
    true
  );

insert into public.pricing_packages (
  tier, name, price, description, features, estimated_time, revisions_included, terms, is_popular, color_theme, sort_order, is_active
) values
  (
    'Basic Package',
    'Starter Pastel',
    '[Harga Paket Basic]',
    'Cocok untuk kebutuhan personal atau proyek awal dengan ruang lingkup ringkas.',
    array['1 konsep utama', 'File akhir PNG & JPG resolusi tinggi', 'Warna dasar sesuai referensi', 'Pengiriman via link cloud'],
    '[Estimasi Basic]',
    '[Jumlah Revisi Basic]',
    'Nominal harga, estimasi waktu, dan jumlah revisi adalah placeholder — silakan sesuaikan melalui Admin Dashboard.',
    false,
    'blue',
    1,
    true
  ),
  (
    'Standard Package',
    'Sweet Studio',
    '[Harga Paket Standard]',
    'Pilihan seimbang untuk brand dan kreator yang membutuhkan variasi aset serta file sumber.',
    array['2 pilihan konsep awal', 'File PNG, JPG & PDF siap pakai', 'Palette & penyesuaian detail', 'File sumber (source file)', 'Prioritas diskusi via chat'],
    '[Estimasi Standard]',
    '[Jumlah Revisi Standard]',
    'Status "Most Popular" dapat diaktifkan atau dipindahkan kapan saja melalui Admin Dashboard.',
    true,
    'pink',
    2,
    true
  ),
  (
    'Premium Package',
    'Dreamy Complete',
    '[Harga Paket Premium]',
    'Paket lengkap untuk kebutuhan komersial, kampanye peluncuran, atau identitas menyeluruh.',
    array['3 konsep & eksplorasi gaya', 'Paket lengkap semua format file', 'Commercial use license', 'Mini brand usage guide', 'Dukungan purna jual'],
    '[Estimasi Premium]',
    '[Jumlah Revisi Premium]',
    'Ketentuan hak pakai komersial dan jadwal pembayaran dapat diperbarui sesuai kebijakan studio Anda.',
    false,
    'lavender',
    3,
    true
  );

insert into public.pricing_addons (name, price, description, sort_order) values
  ('Extra Revision', '[Harga Add-on]', 'Tambahan revisi di luar kuota yang termasuk dalam paket.', 1),
  ('Commercial License', '[Harga Add-on]', 'Izin penggunaan karya untuk promosi berbayar dan merchandise.', 2),
  ('Source File (AI / PSD / Figma)', '[Harga Add-on]', 'File kerja asli yang dapat diedit di masa mendatang.', 3),
  ('Rush Order Priority', '[Harga Add-on]', 'Pengerjaan dipercepat sesuai ketersediaan jadwal studio.', 4);

insert into public.testimonials (
  customer_name, avatar_url, review, rating, service_purchased, is_active, sort_order
) values
  (
    '[Nama Klien 1 — Placeholder]',
    null,
    'Contoh review pelanggan. Ganti teks ini dengan testimoni asli dari klien Anda melalui Admin Dashboard.',
    5,
    'Custom Illustration',
    true,
    1
  ),
  (
    '[Nama Klien 2 — Placeholder]',
    null,
    'Contoh review pelanggan kedua. Anda dapat menambahkan rating, layanan yang dibeli, dan avatar pelanggan.',
    5,
    'Brand Identity',
    true,
    2
  ),
  (
    '[Nama Klien 3 — Placeholder]',
    null,
    'Contoh review pelanggan ketiga untuk memastikan carousel testimoni tampil rapi di desktop maupun mobile.',
    5,
    'Social Media Kit',
    true,
    3
  );

insert into public.faqs (question, answer, sort_order, is_active) values
  (
    'Bagaimana cara melakukan pemesanan?',
    'Pilih layanan dan paket yang Anda inginkan di bagian Pricelist, lalu klik tombol Order Now untuk langsung terhubung ke WhatsApp atau kirim detail melalui form kontak di bawah.',
    1,
    true
  ),
  (
    'Bagaimana sistem pembayaran?',
    'Kebijakan pembayaran (DP, pelunasan, dan metode transfer/e-wallet) dapat Anda sesuaikan melalui Admin Dashboard agar selalu up to date.',
    2,
    true
  ),
  (
    'Berapa lama proses pengerjaan?',
    'Estimasi pengerjaan bergantung pada kompleksitas proyek dan antrean slot. Detail estimasi masing-masing paket tersedia di bagian Pricelist.',
    3,
    true
  ),
  (
    'Apakah tersedia revisi?',
    'Ya! Setiap paket sudah termasuk kuota revisi minor. Jika membutuhkan revisi tambahan, tersedia opsi add-on Extra Revision.',
    4,
    true
  ),
  (
    'Apakah menerima custom request?',
    'Tentu saja. Kirimkan ide, referensi visual, dan kebutuhan khusus Anda melalui form kontak atau WhatsApp untuk dibuatkan penawaran sesuai proyek.',
    5,
    true
  ),
  (
    'Bagaimana cara menghubungi creator?',
    'Anda dapat menghubungi melalui tombol WhatsApp, Instagram, Email, atau mengisi form kontak yang tersedia di section Contact.',
    6,
    true
  );

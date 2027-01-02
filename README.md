# Cute Bunny — Professional Portfolio & Pricelist Website

Website portofolio profesional, katalog layanan, dan pricelist dengan identitas visual **Cute Bunny Aesthetic** (Pastel Sky Blue `#C0E2FD` & Pastel Baby Pink `#FECFDA`), dibangun dengan **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, dan **Supabase** (Database, Authentication, Storage).

## Fitur Utama

- **Desain Pastel Cute Bunny**: Palet warna seimbang (`#C0E2FD`, `#FECFDA`, `#FFFFFF`, `#EAE5FA`, `#FFF9F5`, `#45424A`), tipografi **Fredoka + Nunito + Caveat**, sudut membulat lembut, dan animasi halus.
- **Maskot Kelinci SVG Konsisten**: Pose `waving`, `sitting`, `jumping`, `sleeping`, dan `heart` dengan animasi mengambang, melambai, sparkle, awan parallax, dan interaksi kursor.
- **11 Section Lengkap**: Sticky Navbar, Hero, About Me, Portfolio Showcase (masonry + filter kategori + modal detail), Services Catalog, Pricelist (Basic/Standard/Premium, badge Most Popular, perbandingan paket, expandable detail, add-on, rush order), How to Order (4 langkah), Testimonials Carousel, FAQ Accordion, Contact Form + WhatsApp Order, dan Footer + Back to Top.
- **Admin Dashboard Terlindungi (`/admin`)**: Menggunakan **Supabase Auth** (tanpa password hardcoded di frontend) untuk mengedit pengaturan website, profil & avatar, kategori & proyek portfolio, layanan, paket & harga pricelist, add-on, testimonial, FAQ, upload gambar ke Supabase Storage, dan membaca pesan masuk.
- **SEO & Performance**: Meta Open Graph, Favicon bunny (`src/app/icon.svg`), `sitemap.ts`, `robots.ts`, halaman `loading.tsx`, dan custom `404` (`not-found.tsx`).
- **Placeholder Aman**: Tidak ada nominal harga yang dikarang; semua harga, nama klien, dan testimoni awal berupa placeholder yang siap diubah melalui Admin Dashboard.

## Cara Setup Lokal

1. **Extract ZIP** dan masuk ke folder proyek:
   ```bash
   cd cute-bunny-portfolio
   npm install
   ```
2. **Salin Environment Variables**:
   ```bash
   cp .env.example .env.local
   ```
   Isi `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, dan opsional `NEXT_PUBLIC_WHATSAPP_NUMBER`.
   > Tanpa env Supabase pun, website tetap dapat berjalan menggunakan data placeholder fallback di `src/lib/default-data.ts`.
3. **Jalankan server pengembangan**:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` (beranda) dan `http://localhost:3000/admin` (dashboard admin).

## Cara Setup Supabase

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor** → **New Query**, jalankan isi file `supabase/schema.sql`.
   - Script ini membuat seluruh tabel, trigger `updated_at`, kebijakan **Row Level Security (RLS)**, serta bucket Storage publik bernama `media`.
3. (Opsional) Jalankan isi file `supabase/seed.sql` untuk memasukkan data placeholder awal ke dalam database.
4. **Buat Akun Admin**:
   - Buka **Authentication** → **Users** → **Add User**.
   - Masukkan email dan password admin Anda (centang *Auto Confirm User*).
   - Gunakan email & password tersebut untuk login di `/admin/login`.
5. Salin **Project URL** dan **anon public key** dari **Project Settings** → **API** ke file `.env.local` dan Vercel Environment Variables.

## Deploy ke GitHub & Vercel

1. **Push ke GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Cute Bunny Portfolio & Pricelist"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-NAME.git
   git push -u origin main
   ```
2. **Import ke Vercel**:
   - Hubungkan repository GitHub di [Vercel](https://vercel.com).
   - Tambahkan Environment Variables sesuai `.env.example`.
   - Klik **Deploy**.

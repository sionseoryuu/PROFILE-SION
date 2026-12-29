# Sion Seoryuu (tahap fondasi)

## Sudah ada
Beranda, halaman About/Portfolio/Activities/Merch/Support/Connect (membaca Supabase), 404, design token, skema database + RLS.

## Belum ada
Login dan CMS admin, Contact form, halaman detail, search/filter, Storage, SEO lanjutan, PWA.

## Menjalankan
1. `npm install`
2. Buat proyek Supabase, jalankan `supabase/migrations/001_init.sql` di SQL Editor.
3. Salin `.env.example` ke `.env.local`, isi URL dan anon key.
4. `npm run dev`

## Deploy
Push ke GitHub, import di Vercel, isi dua environment variable yang sama.

## Admin pertama
Buat user di Supabase Auth (matikan sign-up publik), lalu:
`insert into admin_profiles(id) values ('<user-uuid>');`

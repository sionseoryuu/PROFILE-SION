# Sion Seoryu V4.0 — Audit, Changes & Deployment Guide

## 1. Existing Repository Audit
- **Framework**: Next.js `^15.5.0` (App Router), React `^19.1.0`, TypeScript `^5`, Tailwind CSS `^4`.
- **Database & Auth**: Supabase (`@supabase/supabase-js`) with RLS policies (`001_init.sql`, `002_admin.sql`).
- **Official Assets Preserved**:
  - `banner.webp` (1920×1080)
  - `hero-bg.webp` (1920×1080)
  - `logo.webp` (900×451 RGBA)
  - `sion-hero.webp` (326×1066 RGBA full body)
  - `sion-full.webp` (1219×1290 RGBA Little Sion chibi)
  - `sion-lily.webp` (768×1024 portrait with lilies)
  - `sion-portrait.webp` (1000×1096 cheerful Sion)
- **Preserved Existing Links**:
  - TikTok: `https://www.tiktok.com/@sionseoryuu`
  - YouTube: `https://youtube.com/@sionseoryuu`
  - Instagram: `https://www.instagram.com/sionseoryuu`
  - Sociabuzz: `https://sociabuzz.com/sionseoryu/tribe`
  - Email: `sionseoryu@gmail.com`

## 2. What Was Added / Upgraded in V4.0
- **5-Layer Cinematic Hero (`components/CinematicHero.tsx`)**: New dark espresso sanctuary library background (`public/images/fantasy-hero-bg.webp`) layered behind official `sion-hero.webp` artwork with subtle scroll parallax, golden dust embers, ornamental corners, and oversized editorial serif typography exclusive to the hero.
- **Reusable Component Library (`components/`)**:
  - `FantasyNavbar`, `FantasyFooter`, `CinematicHero`, `FantasySectionHeader`, `OrnamentalFrame`, `AmbientParticles`, `ArtworkGallery`, `ProductShowcase`, `SupportPanel`, `ScrollProgress`, `BackToTop`.
- **Interactive Chapters**:
  - **Chapter 01 — Character Archive**: Lily portrait in ornamental frame + RPG info panel + expandable bio.
  - **Chapter 02 — Gallery of Memories**: Category filter pills + editorial grid + accessible lightbox (keyboard arrows, Escape, mobile swipe).
  - **Chapter 03 — Creative Archives**: Portfolio grid with polished empty state.
  - **Chapter 04 — Moments & Activities**: Vertical antique-gold timeline sorted newest first.
  - **Chapter 05 — Treasures of Sion**: Merchandise showcase preserving `Limited Edition Jacket` (`Rp 250.000`, `Preorder`) with `VIEW DETAILS` modal and external `ORDER NOW` link (no fake checkout).
  - **Chapter 06 — Support The Journey**: Dedicated gothic sanctuary backdrop (`fantasy-support-bg.webp`), ornamental frame, Little Sion chibi, preserving Sociabuzz plus configurable platforms.
  - **Chapter 07 — Connect With Sion**: Interactive social cards + Email.
  - **Chapter 08 — Footer**: Logo, quick nav, social links, copyright, BackToTop, Admin link.
- **Upgraded Admin Dashboard (`app/admin/page.tsx`)**: Overview KPI counts, Hero & Settings editor, Character profile, Gallery CRUD, Portfolio, Activities, Merchandise, Support Platforms, Social Links, and Section Order.
- **Non-Destructive Database Migration (`supabase/migrations/003_v4_upgrade.sql`)**: Adds `gallery_items`, `media_assets`, and optional columns (`category`, `display_order`, `personality`, `title_role`) without deleting any existing data.
- **SEO & PWA**: `public/manifest.json`, generated icons (`public/icons/`), `app/sitemap.ts`, `app/robots.ts`, `next.config.ts` with security headers & `no-store`/`noindex` for `/admin`.

## 3. Deployment Steps (GitHub + Vercel + Supabase)
1. **Supabase**: Open your Supabase SQL Editor and run `supabase/migrations/003_v4_upgrade.sql` (safe to re-run; preserves existing data).
2. **Environment Variables** (in Vercel & `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. **Local Check**:
   ```bash
   npm install
   npm run build
   ```
4. **Deploy**: Push the updated repository to GitHub; Vercel will automatically rebuild and deploy.
5. **Post-Deploy Verification**: Verify `/`, `/#character`, `/#merch`, `/#support`, `/admin` login, `manifest.json`, and `sitemap.xml`.

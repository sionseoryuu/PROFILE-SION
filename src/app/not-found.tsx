import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BunnyMascot } from '@/components/bunny/BunnyMascot';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-pastel-hero flex flex-col items-center justify-center px-6 text-center">
      <BunnyMascot pose="sleeping" size={200} />
      <p className="mt-4 font-heading font-bold text-6xl text-bunny-pink-deep">404</p>
      <h1 className="mt-2 font-heading font-bold text-2xl sm:text-3xl text-bunny-charcoal">
        Oops! This bunny hopped away.
      </h1>
      <p className="mt-2 max-w-md text-bunny-muted text-sm sm:text-base">
        Halaman yang Anda cari tidak ditemukan atau sudah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bunny-charcoal text-white font-heading font-semibold text-sm shadow-pastel hover:bg-bunny-charcoal/90 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Beranda</span>
      </Link>
    </main>
  );
}

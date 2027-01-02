import { BunnyMascot } from '@/components/bunny/BunnyMascot';

export default function Loading() {
  return (
    <div className="min-h-screen bg-pastel-hero flex flex-col items-center justify-center p-6 text-center">
      <BunnyMascot pose="jumping" size={160} />
      <p className="mt-4 font-heading font-semibold text-xl text-bunny-charcoal animate-pulse">
        Loading pastel magic...
      </p>
    </div>
  );
}

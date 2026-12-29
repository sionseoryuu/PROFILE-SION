"use client";

const PARTICLES = [
  { left: "6%", bottom: "8%", size: 3, delay: "0s", duration: "11s" },
  { left: "14%", bottom: "22%", size: 4, delay: "2s", duration: "13s" },
  { left: "23%", bottom: "5%", size: 2.5, delay: "4s", duration: "10s" },
  { left: "34%", bottom: "16%", size: 3.5, delay: "1s", duration: "14s" },
  { left: "45%", bottom: "12%", size: 3, delay: "6s", duration: "12s" },
  { left: "56%", bottom: "6%", size: 4.5, delay: "3s", duration: "15s" },
  { left: "68%", bottom: "20%", size: 2.5, delay: "5s", duration: "11s" },
  { left: "77%", bottom: "10%", size: 3.5, delay: "7s", duration: "13s" },
  { left: "86%", bottom: "18%", size: 3, delay: "2.5s", duration: "12s" },
  { left: "93%", bottom: "7%", size: 4, delay: "8s", duration: "14s" },
  { left: "29%", bottom: "32%", size: 2, delay: "3.5s", duration: "16s" },
  { left: "62%", bottom: "28%", size: 2, delay: "6.5s", duration: "15s" },
];

export default function AmbientParticles({ className = "" }: { className?: string }) {
  return (
    <div className={`embers ${className}`} aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <i
          key={i}
          style={{
            left: p.left,
            bottom: p.bottom,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

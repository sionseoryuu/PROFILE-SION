'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export function PastelCloud({
  className = '',
  color = '#FFFFFF',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M34 66C18 66 8 56 8 44C8 33 17 24 29 24C34 11 48 4 64 4C77 4 89 9 96 18C101 15 107 13 114 13C131 13 145 24 148 39C161 39 172 47 172 56C172 62 164 66 154 66H34Z"
        fill={color}
      />
    </svg>
  );
}

export function FloatingDecorations() {
  const { scrollY } = useScroll();
  const ySlow = useTransform(scrollY, [0, 800], [0, -80]);
  const yFast = useTransform(scrollY, [0, 800], [0, -140]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top left cloud */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute -left-10 top-14 w-40 md:w-56 opacity-85"
      >
        <PastelCloud className="w-full h-auto drop-shadow-sm" color="#FFFFFF" />
      </motion.div>

      {/* Top right cloud */}
      <motion.div
        style={{ y: yFast }}
        className="absolute -right-8 top-24 w-36 md:w-52 opacity-80"
      >
        <PastelCloud className="w-full h-auto drop-shadow-sm" color="#FFF9F5" />
      </motion.div>

      {/* Floating pastel heart */}
      <motion.svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="#FECFDA"
        className="absolute left-[12%] top-[28%] opacity-80"
        animate={{ y: [0, -12, 0], rotate: [-8, 8, -8] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M12 21s-7.5-4.7-9.5-9C.8 8.3 3.2 4.5 7 4.5c2 0 3.7 1 5 2.7 1.3-1.7 3-2.7 5-2.7 3.8 0 6.2 3.8 4.5 7.5-2 4.3-9.5 9-9.5 9z" />
      </motion.svg>

      {/* Floating blue star */}
      <motion.svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="#7EB9EB"
        className="absolute right-[14%] top-[18%] opacity-75"
        animate={{ scale: [0.85, 1.15, 0.85], rotate: [0, 18, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
      </motion.svg>

      {/* Floating flower */}
      <motion.svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        className="absolute left-[22%] bottom-[16%] opacity-80"
        animate={{ y: [0, 10, 0], rotate: [0, 360] }}
        transition={{
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
        }}
      >
        <circle cx="12" cy="7" r="4" fill="#EAE5FA" />
        <circle cx="17" cy="12" r="4" fill="#EAE5FA" />
        <circle cx="12" cy="17" r="4" fill="#EAE5FA" />
        <circle cx="7" cy="12" r="4" fill="#EAE5FA" />
        <circle cx="12" cy="12" r="3" fill="#FECFDA" />
      </motion.svg>

      {/* Sparkle dot */}
      <motion.svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="#F09BB0"
        className="absolute right-[24%] bottom-[22%] opacity-75"
        animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.4, 0.95, 0.4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M12 1l2 9 9 2-9 2-2 9-2-9-9-2 9-2 2-9z" />
      </motion.svg>
    </div>
  );
}

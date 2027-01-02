'use client';

import { motion } from 'framer-motion';

export type BunnyPose = 'waving' | 'sitting' | 'jumping' | 'sleeping' | 'heart';

interface BunnyMascotProps {
  pose?: BunnyPose;
  className?: string;
  size?: number;
  animate?: boolean;
}

/**
 * Consistent Cute Bunny mascot illustration system.
 * Uses the exact project palette: #FFFFFF body, #FECFDA pink bow/ears,
 * #C0E2FD pastel sky blue accents, and #45424A soft charcoal outlines.
 */
export function BunnyMascot({
  pose = 'waving',
  className = '',
  size = 240,
  animate = true,
}: BunnyMascotProps) {
  const floatAnimation = animate
    ? pose === 'jumping'
      ? { y: [0, -14, 0], rotate: [0, -2, 2, 0] }
      : pose === 'sleeping'
      ? { scale: [1, 1.02, 1] }
      : { y: [0, -10, 0] }
    : undefined;

  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      animate={floatAnimation}
      transition={{
        duration: pose === 'jumping' ? 2.6 : 4.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_12px_20px_rgba(126,185,235,0.25)]"
      >
        {/* Soft pastel halo behind bunny */}
        <circle cx="130" cy="142" r="88" fill="#C0E2FD" fillOpacity="0.32" />
        <circle cx="152" cy="116" r="56" fill="#FECFDA" fillOpacity="0.32" />

        {/* Sleeping pose */}
        {pose === 'sleeping' ? (
          <g>
            {/* Cloud pillow */}
            <path
              d="M52 192c-16 0-26-10-26-22 0-12 10-21 24-21 4-12 18-20 34-20 8 0 15 2 21 6 8-10 22-16 38-16 24 0 43 16 45 36 16 1 28 11 28 24 0 13-13 24-30 24H64c-4 0-8-1-12-1z"
              fill="#FFFFFF"
              stroke="#C0E2FD"
              strokeWidth="4"
            />
            {/* Ears resting */}
            <ellipse
              cx="88"
              cy="128"
              rx="16"
              ry="38"
              transform="rotate(-58 88 128)"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />
            <ellipse
              cx="90"
              cy="129"
              rx="8"
              ry="24"
              transform="rotate(-58 90 129)"
              fill="#FECFDA"
            />
            <ellipse
              cx="118"
              cy="118"
              rx="15"
              ry="34"
              transform="rotate(-38 118 118)"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />
            <ellipse
              cx="118"
              cy="119"
              rx="7"
              ry="20"
              transform="rotate(-38 118 119)"
              fill="#FECFDA"
            />
            {/* Curled body */}
            <ellipse
              cx="148"
              cy="168"
              rx="52"
              ry="34"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />
            {/* Fluffy tail */}
            <circle
              cx="202"
              cy="166"
              r="14"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />
            {/* Head */}
            <ellipse
              cx="106"
              cy="158"
              rx="42"
              ry="34"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />
            {/* Closed eyes */}
            <path
              d="M84 156c4 5 10 5 14 0M114 156c4 5 10 5 14 0"
              stroke="#45424A"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Blush */}
            <ellipse cx="78" cy="166" rx="8" ry="5" fill="#FECFDA" fillOpacity="0.85" />
            <ellipse cx="134" cy="166" rx="8" ry="5" fill="#FECFDA" fillOpacity="0.85" />
            {/* Tiny nose & mouth */}
            <circle cx="106" cy="164" r="3" fill="#F09BB0" />
            {/* Pink ribbon bow */}
            <g transform="translate(86, 125) rotate(-18)">
              <path
                d="M0 0C-14 -10 -18 8 0 6C18 8 14 -10 0 0Z"
                fill="#FECFDA"
                stroke="#45424A"
                strokeWidth="3"
              />
              <circle cx="0" cy="3" r="4.5" fill="#FFFFFF" stroke="#45424A" strokeWidth="2.5" />
            </g>
            {/* Floating Zzz */}
            <motion.text
              x="166"
              y="108"
              fill="#7EB9EB"
              fontFamily="Fredoka, sans-serif"
              fontWeight="700"
              fontSize="24"
              animate={animate ? { opacity: [0.3, 1, 0.3], y: [0, -8, -14] } : undefined}
              transition={{ duration: 2.8, repeat: Infinity }}
            >
              Z
            </motion.text>
            <motion.text
              x="190"
              y="88"
              fill="#F09BB0"
              fontFamily="Fredoka, sans-serif"
              fontWeight="700"
              fontSize="18"
              animate={animate ? { opacity: [0.2, 0.95, 0.2], y: [0, -10, -16] } : undefined}
              transition={{ duration: 2.8, delay: 0.5, repeat: Infinity }}
            >
              z
            </motion.text>
          </g>
        ) : (
          <g>
            {/* Long Ears */}
            <g>
              {/* Left ear */}
              <motion.g
                style={{ transformOrigin: '104px 104px' }}
                animate={animate ? { rotate: [-2, 3, -2] } : undefined}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse
                  cx="100"
                  cy="62"
                  rx="18"
                  ry="46"
                  transform="rotate(-10 100 62)"
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
                <ellipse
                  cx="100"
                  cy="64"
                  rx="9"
                  ry="30"
                  transform="rotate(-10 100 64)"
                  fill="#FECFDA"
                />
              </motion.g>
              {/* Right ear */}
              <motion.g
                style={{ transformOrigin: '154px 104px' }}
                animate={animate ? { rotate: [2, -4, 2] } : undefined}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse
                  cx="158"
                  cy="62"
                  rx="18"
                  ry="46"
                  transform="rotate(11 158 62)"
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
                <ellipse
                  cx="158"
                  cy="64"
                  rx="9"
                  ry="30"
                  transform="rotate(11 158 64)"
                  fill="#FECFDA"
                />
              </motion.g>
            </g>

            {/* Ground shadow */}
            <ellipse
              cx="130"
              cy="228"
              rx={pose === 'jumping' ? 40 : 54}
              ry="11"
              fill="#7EB9EB"
              fillOpacity="0.22"
            />

            {/* Tail */}
            <circle
              cx="176"
              cy="192"
              r="14"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />

            {/* Body */}
            <path
              d="M90 162c-12 18-12 52 14 58h52c26-6 26-40 14-58H90z"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Pastel blue scarf / collar accent */}
            <path
              d="M94 162c12 10 60 10 72 0"
              stroke="#C0E2FD"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M94 162c12 10 60 10 72 0"
              stroke="#45424A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeOpacity="0.5"
            />

            {/* Feet */}
            <ellipse
              cx="108"
              cy={pose === 'jumping' ? 216 : 220}
              rx="16"
              ry="10"
              transform={pose === 'jumping' ? 'rotate(-16 108 216)' : undefined}
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />
            <ellipse
              cx="152"
              cy={pose === 'jumping' ? 214 : 220}
              rx="16"
              ry="10"
              transform={pose === 'jumping' ? 'rotate(16 152 214)' : undefined}
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />

            {/* Arms */}
            {pose === 'waving' ? (
              <>
                <ellipse
                  cx="84"
                  cy="182"
                  rx="11"
                  ry="16"
                  transform="rotate(25 84 182)"
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
                <motion.g
                  style={{ transformOrigin: '170px 176px' }}
                  animate={animate ? { rotate: [0, 20, -6, 18, 0] } : undefined}
                  transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.5 }}
                >
                  <ellipse
                    cx="182"
                    cy="160"
                    rx="11"
                    ry="20"
                    transform="rotate(36 182 160)"
                    fill="#FFFFFF"
                    stroke="#45424A"
                    strokeWidth="4"
                  />
                  <circle cx="192" cy="144" r="3" fill="#FECFDA" />
                </motion.g>
              </>
            ) : pose === 'heart' ? (
              <>
                <ellipse
                  cx="108"
                  cy="184"
                  rx="12"
                  ry="10"
                  transform="rotate(24 108 184)"
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
                <ellipse
                  cx="152"
                  cy="184"
                  rx="12"
                  ry="10"
                  transform="rotate(-24 152 184)"
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
                <motion.path
                  d="M130 202c-2 0-24-14-24-28 0-9 7-15 14-15 5 0 8 3 10 6 2-3 5-6 10-6 7 0 14 6 14 15 0 14-22 28-24 28z"
                  fill="#FECFDA"
                  stroke="#45424A"
                  strokeWidth="3.5"
                  animate={animate ? { scale: [1, 1.08, 1] } : undefined}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  style={{ transformOrigin: '130px 182px' }}
                />
              </>
            ) : (
              <>
                <ellipse
                  cx="88"
                  cy={pose === 'jumping' ? 168 : 184}
                  rx="11"
                  ry="16"
                  transform={pose === 'jumping' ? 'rotate(-36 88 168)' : 'rotate(20 88 184)'}
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
                <ellipse
                  cx="172"
                  cy={pose === 'jumping' ? 168 : 184}
                  rx="11"
                  ry="16"
                  transform={pose === 'jumping' ? 'rotate(36 172 168)' : 'rotate(-20 172 184)'}
                  fill="#FFFFFF"
                  stroke="#45424A"
                  strokeWidth="4"
                />
              </>
            )}

            {/* Head */}
            <ellipse
              cx="130"
              cy="128"
              rx="50"
              ry="42"
              fill="#FFFFFF"
              stroke="#45424A"
              strokeWidth="4"
            />

            {/* Pink Ribbon Bow on ear */}
            <g transform="translate(152, 92) rotate(18)">
              <path
                d="M0 0C-15 -11 -20 9 0 7C20 9 15 -11 0 0Z"
                fill="#FECFDA"
                stroke="#45424A"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              <circle
                cx="0"
                cy="3.5"
                r="5"
                fill="#FFFFFF"
                stroke="#45424A"
                strokeWidth="2.8"
              />
            </g>

            {/* Eyes */}
            <circle cx="109" cy="126" r="6" fill="#45424A" />
            <circle cx="107" cy="123.5" r="2.2" fill="#FFFFFF" />
            <circle cx="151" cy="126" r="6" fill="#45424A" />
            <circle cx="149" cy="123.5" r="2.2" fill="#FFFFFF" />

            {/* Blush cheeks */}
            <ellipse cx="96" cy="138" rx="10" ry="6" fill="#FECFDA" fillOpacity="0.9" />
            <ellipse cx="164" cy="138" rx="10" ry="6" fill="#FECFDA" fillOpacity="0.9" />

            {/* Nose & smile */}
            <ellipse cx="130" cy="134" rx="4.5" ry="3.2" fill="#F09BB0" />
            <path
              d="M122 140c3 4 6 4 8 0 2 4 5 4 8 0"
              stroke="#45424A"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Sparkle accents */}
        <motion.path
          d="M52 72l3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8z"
          fill="#FECFDA"
          animate={animate ? { scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] } : undefined}
          transition={{ duration: 2.4, repeat: Infinity }}
          style={{ transformOrigin: '52px 83px' }}
        />
        <motion.path
          d="M210 92l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5 2.5-6.5z"
          fill="#7EB9EB"
          animate={animate ? { scale: [1.1, 0.75, 1.1], opacity: [0.6, 1, 0.6] } : undefined}
          transition={{ duration: 2.8, repeat: Infinity }}
          style={{ transformOrigin: '210px 101px' }}
        />
      </svg>
    </motion.div>
  );
}

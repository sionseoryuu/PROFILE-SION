import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bunny: {
          blue: '#C0E2FD',
          'blue-soft': '#E6F3FF',
          'blue-deep': '#7EB9EB',
          pink: '#FECFDA',
          'pink-soft': '#FFF0F3',
          'pink-deep': '#F09BB0',
          white: '#FFFFFF',
          lavender: '#EAE5FA',
          cream: '#FFF9F5',
          charcoal: '#45424A',
          muted: '#726E78',
        },
      },
      fontFamily: {
        heading: ['var(--font-fredoka)', 'Fredoka', 'sans-serif'],
        body: ['var(--font-nunito)', 'Nunito', 'sans-serif'],
        accent: ['var(--font-caveat)', 'Caveat', 'cursive'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        pastel: '0 10px 30px -10px rgba(126, 185, 235, 0.25), 0 4px 14px -6px rgba(254, 207, 218, 0.35)',
        'pastel-lg': '0 20px 50px -15px rgba(126, 185, 235, 0.30), 0 8px 24px -10px rgba(240, 155, 176, 0.30)',
        card: '0 6px 24px -8px rgba(69, 66, 74, 0.08)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(3deg)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(16deg)' },
          '40%': { transform: 'rotate(-8deg)' },
          '60%': { transform: 'rotate(14deg)' },
          '80%': { transform: 'rotate(-4deg)' },
        },
        'soft-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
      },
      animation: {
        float: 'float 4.5s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        wave: 'wave 1.8s ease-in-out 2',
        'soft-bounce': 'soft-bounce 2.8s ease-in-out infinite',
        sparkle: 'sparkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

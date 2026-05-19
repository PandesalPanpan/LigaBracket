import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Newsprint / almanac palette — warm paper + deep ink + a single vermilion accent
        paper: '#F1EADB',
        'paper-dim': '#E8DFCB',
        'paper-line': '#D7C9AC',
        'paper-deep': '#DCD0B5',
        ink: '#14110D',
        'ink-soft': '#2A241D',
        'ink-mute': '#6B6256',
        'ink-faint': '#9A8F7E',
        vermilion: '#C8321E',
        'vermilion-dark': '#8E2110',
        olive: '#5C5B3F',
        gold: '#A88331',
        moss: '#3F5236',
      },
      fontFamily: {
        // Distinctive editorial trio: heavy display + characterful serif + mono
        display: ['"Archivo Black"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Fraunces"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        cap: '0.18em',
        wider2: '0.32em',
      },
      boxShadow: {
        ink: '4px 4px 0 0 #14110D',
        'ink-sm': '2px 2px 0 0 #14110D',
        'ink-lg': '6px 6px 0 0 #14110D',
        'vermilion-sm': '2px 2px 0 0 #C8321E',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out',
        'rise': 'rise 0.5s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'marquee': 'marquee 38s linear infinite',
        'stamp': 'stamp 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        stamp: {
          '0%': { opacity: '0', transform: 'scale(1.4) rotate(-8deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(-4deg)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

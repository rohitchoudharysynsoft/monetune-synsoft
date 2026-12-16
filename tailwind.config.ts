import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        ring: 'hsl(var(--ring))',
        brand: {
          bg: '#0A0A0A',
          surface: '#141414',
          elevated: '#1A1A1A',
          border: '#2E2E2E',
          crimson: '#D81A37',
          'crimson-hover': '#B0142C',
          'crimson-soft': '#1E0A0E',
        },
      },
      boxShadow: {
        'crimson-glow': '0 0 38px -6px rgba(216, 26, 55, 0.55)',
        'crimson-sm': '0 0 20px -4px rgba(216, 26, 55, 0.35)',
        'node-glow': '0 0 26px -4px rgba(216, 26, 55, 0.48)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;

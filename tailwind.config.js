/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        ar: ['Tajawal', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        gold: { DEFAULT: '#d9a858', light: '#e8bf74', deep: '#c49039', bright: '#f5b400' },
        teal: { glow: '#5fd0dc', deep: '#0f6f78' },
        // Sun / shared surfaces
        ink: { navy: '#0f1626', nav: '#0d0c12', card: '#140f1e', panel: '#1e1f2c', stat: '#202631', foot: '#05060a' },
        // Milky Way surfaces (slightly bluer)
        space: { card: '#171a24', panel: '#1e2230' },
      },
    },
  },
  plugins: [],
};

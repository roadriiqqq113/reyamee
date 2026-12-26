/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Amiri', 'Noto Naskh Arabic', 'Times New Roman', 'serif'],
        body: ['Tajawal', 'Noto Sans Arabic', 'Tahoma', 'sans-serif'],
        latin: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        emerald: {
          deep: '#0B3D2E',
          ink: '#0E4A38',
          soft: '#1C6A50',
        },
        forest: '#123B2D',
        ivory: {
          DEFAULT: '#F4EDE0',
          warm: '#EFE6D4',
          deep: '#E6DAC4',
        },
        gold: {
          DEFAULT: '#C9A227',
          soft: '#D9BC63',
          deep: '#9A7A1C',
        },
        crimson: '#A63B2E',
      },
    },
  },
  plugins: [],
};

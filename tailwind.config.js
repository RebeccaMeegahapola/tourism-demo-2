/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0a1628',
          800: '#0d1f3c',
          700: '#122850',
        },
        ocean: {
          600: '#1e6091',
          500: '#2878b0',
          400: '#4a9cc7',
        },
        seafoam: {
          300: '#a8d5e2',
          200: '#c8e8f0',
          100: '#e4f4f8',
        },
        sky: {
          50: '#f0f7ff',
          100: '#daeeff',
        },
        offwhite: '#fafaf7',
        gold: {
          400: '#d4a853',
          500: '#b88f3f',
        },
        sand: {
          50: '#f5f0e8',
        },
        terracotta: {
          500: '#c4622d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: '#521922',
          deep: '#3d1118',
          soft: '#6e2b36',
          light: '#883a48',
        },
        rose: {
          DEFAULT: '#9c535e',
          light: '#cf929d',
          soft: '#e8cbcf',
        },
        gold: {
          DEFAULT: '#c59d5f',
          deep: '#9c7836',
          light: '#dfc28e',
          shimmer: '#f3e3bc',
        },
        blush: {
          DEFAULT: '#f8f2ec',
          deep: '#eddcd2',
          darker: '#e2cfc2',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Parisienne"', '"Alex Brush"', 'cursive'],
        arabic: ['"Amiri"', 'serif'],
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 0 70px rgba(70, 20, 30, 0.28), 0 10px 40px rgba(0, 0, 0, 0.15)',
        'wax': 'inset 0 2px 4px rgba(255, 255, 255, 0.4), inset 0 -3px 6px rgba(0, 0, 0, 0.4), 0 8px 25px rgba(60, 15, 25, 0.4)',
        'emboss': 'inset 0 1px 2px rgba(255, 255, 255, 0.8), 0 2px 5px rgba(0, 0, 0, 0.08)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.04)' },
        }
      },
      animation: {
        shimmer: 'shimmer 4s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
        pulseSlow: 'pulseSlow 2.5s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
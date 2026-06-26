/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          bg: '#F1F6F4',
          surface: '#D9E8E2',
          accent: '#FFC801',
          dark: '#172B36',
        },
        secondary: {
          accent: '#FF9932',
          dark: '#114C5A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      animation: {
        fadeUp: 'fadeUp 0.8s ease-out forwards',
        marquee: 'marquee 25s linear infinite',
        float: 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}

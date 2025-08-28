// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
  schabo: ['Schabo', 'sans-serif'],
  bebas: ['Bebas Neue', 'cursive'],
  helvetica: ['Helvetica', 'Arial', 'sans-serif'],
  outfit: ['Outfit', 'sans-serif'],
  montHeavy: ['Mont-Heavy', 'sans-serif'],
},
      animation: {
        blink: 'blink 1.2s infinite',
        marquee: 'marquee 30s linear infinite',
        'marquee-fast': 'marquee 15s linear infinite',
        'blink-slow': 'blink 2s infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
    },
  },
  plugins: [],
}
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
          red: '#8B0000',
          darkRed: '#5C0000',
          gold: '#D4AF37',
          lightGold: '#F4D03F',
        }
      },
    },
  },
  plugins: [],
}
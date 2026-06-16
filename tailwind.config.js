/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'amber-glow': '#F59E0B',
        'background': '#fef9f2',
        'cream-base': '#FEFAE0',
        'ink-charcoal': '#2D2D2D',
        'outline': '#887364',
        'primary': '#8d4b00',
        'sage-haze': '#A5A58D',
        'secondary': '#5c614d',
        'terracotta-soft': '#DDA15E',
      },
      fontFamily: {
        sans: ['"Nunito Sans"', 'sans-serif'],
        heading: ['"Quicksand"', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.5rem',
      }
    },
  },
  plugins: [],
}

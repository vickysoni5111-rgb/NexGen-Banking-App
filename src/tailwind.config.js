/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#004A96', // J.P. Morgan Blue
        secondary: '#002F6C',
      }
    },
  },
  plugins: [],
}
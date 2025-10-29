/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Path ke semua file React Anda
  ],
  theme: {
    extend: {
      fontFamily: {
        // 'sans' akan jadi default
        sans: ['Inter', 'sans-serif'], 
        // 'serif' bisa kita panggil manual
        serif: ['Playfair Display', 'serif'], 
      },
    },
  },
  plugins: [],
}
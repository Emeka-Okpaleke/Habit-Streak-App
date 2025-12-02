/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6C63FF',
        secondary: '#FF6584',
        success: '#4CAF50',
        warning: '#FFC107',
        background: '#F8F9FF',
        card: '#FFFFFF',
        textDark: '#2D3436',
        textLight: '#636E72',
        streak: '#FF9F43',
      },
    },
  },
  plugins: [],
};

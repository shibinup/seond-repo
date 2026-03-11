/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5F6FFF",   // Prescripto blue
        secondary: "#F5F7FF",
      },
    },
  },
  plugins: [],
};

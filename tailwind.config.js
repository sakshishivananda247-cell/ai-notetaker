/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c2433",
        paper: "#f3f5f8",
        rule: "#d8dee7",
        brand: { DEFAULT: "#2748d8", dark: "#1d37a8", soft: "#e8edfc" },
        marker: "#fff1a8",
      },
      fontFamily: {
        serif: ['"Iowan Old Style"', "Palatino", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

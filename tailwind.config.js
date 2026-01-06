/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#9333ea",
        accent: "#22c55e",
        dark: "#0f172a",
        light: "#f8fafc",
      },
    },
  },
  plugins: [],
}

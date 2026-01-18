/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f6ff",
          100: "#dbe9ff",
          200: "#b9d5ff",
          300: "#8eb9ff",
          400: "#5d96ff",
          500: "#3b7bff",
          600: "#285be6",
          700: "#1f48b8",
          800: "#1e3c8d",
          900: "#1f356f"
        }
      }
    }
  },
  plugins: []
};

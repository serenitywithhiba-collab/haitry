
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hibared: "#c81e34",
        hibapink: "#fdf9fb"
      }
    }
  },
  plugins: []
};

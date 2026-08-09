// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(210, 70%, 50%)", // deep indigo
        accent: "hsl(165, 70%, 45%)", // teal
        surface: "hsl(0, 0%, 100%)",
        background: "hsl(210, 20%, 98%)",
        "background-dark": "hsl(210, 30%, 10%)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef3ec",
          100: "#d7e3d2",
          200: "#a9c2a0",
          300: "#7a9f6f",
          400: "#557d4b",
          500: "#3d6234",
          600: "#2d4a27",
          700: "#1f361c",
          800: "#152613",
          900: "#0c160b",
        },
        bg: {
          DEFAULT: "#0e1810",
          card: "rgba(255,255,255,0.04)",
        },
        cream: "#f6f4ec",
        gold: "#d9c98a",
        sand: "#efe9da",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px -8px rgba(21,48,26,0.18)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

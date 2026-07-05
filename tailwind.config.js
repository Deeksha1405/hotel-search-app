/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E4413A",      // Goibibo-style red/orange
        primaryDark: "#C42D28",
        secondary: "#1A73E8",    // blue for links/secondary CTAs
        accent: "#FFB400",       // rating/badge yellow
        ink: "#1C1C1E",
        muted: "#6B7280",
        surface: "#F7F8FA",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

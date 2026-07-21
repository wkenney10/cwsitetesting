import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          DEFAULT: "#4B2D73",
          light: "#6B4D93",
          dark: "#3A1F5C",
          50: "#F5F0FA",
          100: "#EBE1F5",
          200: "#D4C0E8",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#D4BC72",
          dark: "#A8893A",
        },
        cream: "#FDF6F0",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "Cambria", "serif"],
        sans: [
          "'Inter'",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;

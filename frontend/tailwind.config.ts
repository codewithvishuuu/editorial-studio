import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        paper: "#ffffff",
        smoke: "#666666",
        dim: "#444444",
        ash: "#3A3A3A",
        lime: "#D8FF3E",
        tangerine: "#FF5B2E",
        ultramarine: "#4B5BFF",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        anton: ["var(--font-anton)", "Impact", "sans-serif"],
        condensed: ["var(--font-condensed)", "Arial Narrow", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

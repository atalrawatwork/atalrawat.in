import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#7c3aed", dark: "#6d28d9", tint: "#f1eafe" },
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        hand: ["var(--font-hand)", "Comic Sans MS", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;

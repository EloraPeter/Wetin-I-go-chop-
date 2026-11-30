// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        tomato: {
          DEFAULT: "#EA4E20",
          dark: "#C43F16",
          light: "#FF7A2F",
        },
        cream: "#FFF8E8",
        gold: "#F2AC00",
        charcoal: "#35180D",
        leaf: "#5E8C61",
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 24px -12px rgba(31,31,31,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;

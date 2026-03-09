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
        forest: "#1A2B1F",
        "deep-forest": "#0F1A12",
        fern: "#3A6647",
        brass: "#B8933A",
        "brass-light": "#D4AA55",
        "brass-deep": "#8A6D28",
        cream: "#F5F0E8",
        stone: "#9A9488",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        ui: ["Jost", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
      animation: {
        "brass-pulse": "brass-pulse 2s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.6s ease forwards",
        "spin-slow": "spin-slow 2s linear infinite",
      },
      keyframes: {
        "brass-pulse": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(184, 147, 58, 0.4)" },
          "50%": { boxShadow: "0 0 0 8px rgba(184, 147, 58, 0)" },
        },
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

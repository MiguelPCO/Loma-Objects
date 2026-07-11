import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bone: "#F2EBDD",
        sand: "#C89B6D",
        cinnamon: "#A65F3B",
        clay: "#B96545",
        olive: "#7E8467",
        stone: "#8C887F",
        walnut: "#4A2D21",
        travertine: "#D8C5A6",
        nose: "#1C1815",
        brass: "#B08A4A"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Satoshi", "Avenir Next", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Consolas", "monospace"]
      },
      boxShadow: {
        mineral: "0 28px 80px -52px rgba(74, 45, 33, 0.45)",
        line: "inset 0 1px 0 rgba(255,255,255,0.38)"
      },
      opacity: {
        12: "0.12",
        15: "0.15",
        18: "0.18",
        32: "0.32",
        35: "0.35",
        38: "0.38",
        46: "0.46",
        48: "0.48",
        52: "0.52",
        54: "0.54",
        55: "0.55",
        58: "0.58",
        62: "0.62",
        64: "0.64",
        66: "0.66",
        68: "0.68",
        72: "0.72",
        74: "0.74",
        76: "0.76",
        86: "0.86"
      }
    }
  },
  plugins: []
};

export default config;

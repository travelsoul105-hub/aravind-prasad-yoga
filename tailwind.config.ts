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
        forest: "#1A1208",
        terracotta: "#C4714A",
        gold: "#C9A84C",
        ivory: "#F7F3EC",
        charcoal: "#2C2C2C",
        "forest-light": "#2E1E10",
        "ivory-dark": "#EDE8DF",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      letterSpacing: {
        widest2: "0.2em",
      },
      lineHeight: {
        tight2: "1.15",
      },
    },
  },
  plugins: [],
};
export default config;

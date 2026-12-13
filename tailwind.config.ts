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
        obsidian: "#0B0A08",
        charcoal: "#15120F",
        surface: "#1C1813",
        ivory: "#F5F0E8",
        champagne: {
          muted: "#B8AA96",
          gold: "#C6A46A",
          highlight: "#E9D6B5",
        },
        bronze: "#8E7250",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.24em",
        luxury: "0.16em",
      },
      backgroundImage: {
        "warm-radial":
          "radial-gradient(circle at center, rgba(198, 164, 106, 0.14) 0%, rgba(21, 18, 15, 0.4) 45%, rgba(11, 10, 8, 1) 80%)",
      },
    },
  },
  plugins: [],
};

export default config;

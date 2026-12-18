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
        ink: "#0c1224",
        "ink-soft": "#162038",
        paper: "#f4f0e8",
        "paper-2": "#e8e2d6",
        accent: "#ee6c2b",
        "accent-deep": "#c45116",
        muted: "#5c574f",
        "muted-inv": "#c9c3b6",
        line: "#ddd6c8",
        "line-inv": "#2c385c",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Iowan Old Style", "Georgia", "serif"],
      },
      fontSize: {
        hero: ["clamp(3.1rem, 7.6vw, 6.6rem)", { lineHeight: "0.9", letterSpacing: "-0.035em" }],
        title: ["clamp(2.15rem, 4vw, 3.6rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
      },
    },
  },
  plugins: [],
};
export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: "#f79546",
        black: "#0e0e0e",
        gray: "#6b6b6b",
        light: "#f4f4f2",
        navy: "#2a3550",
        "dark-gray": "#1a1a1a",
      },
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

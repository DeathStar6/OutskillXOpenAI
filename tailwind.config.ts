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
        ink: "#07110d",
        panel: "rgba(12, 27, 21, 0.72)",
        neon: "#39ff88",
        mint: "#9fffc2",
        line: "rgba(159, 255, 194, 0.18)"
      },
      boxShadow: {
        glow: "0 0 32px rgba(57, 255, 136, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;

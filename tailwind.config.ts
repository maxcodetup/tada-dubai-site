import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: { DEFAULT: "#1F3FBF", soft: "#E7EBF8" },
        yellow: { DEFAULT: "#FEEE00" },
        ink: "#1A1F36",
        muted: "#5A6283",
      },
      fontFamily: {
        display: ["var(--f-display)", "system-ui", "sans-serif"],
        sans: ["var(--f-body)", "system-ui", "sans-serif"],
        mono: ["var(--f-display)", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "24px" },
    },
  },
  plugins: [],
};
export default config;

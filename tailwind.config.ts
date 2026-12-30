import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--canvas) / <alpha-value>)",
        bgDeep: "rgb(var(--bg-deep) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        surfaceHigh: "rgb(var(--surface-elevated) / <alpha-value>)",
        border: "var(--border-hairline)",
        primary: "rgb(var(--accent) / <alpha-value>)",
        error: "rgb(var(--error) / <alpha-value>)",
        textPrimary: "rgb(var(--ink) / <alpha-value>)",
        textSecondary: "rgb(var(--ink-muted) / <alpha-value>)",
        textTertiary: "rgb(var(--ink-quiet) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-geist)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

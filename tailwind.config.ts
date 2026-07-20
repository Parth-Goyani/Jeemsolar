import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--paper)",
        foreground: "var(--ink)",
        navy: {
          900: "var(--navy-900)",
          700: "var(--navy-700)",
          500: "var(--navy-500)",
        },
        line: "var(--line)",
        paper: "var(--paper)",
        ink: "var(--ink)",
        white: "var(--white)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;

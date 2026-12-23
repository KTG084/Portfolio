/* eslint-disable @typescript-eslint/no-require-imports */
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./Windows/**/*.{js,ts,jsx,tsx,mdx}",
    "./HOC/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["var(--font-roboto)", "monospace"],
        georama: ["var(--font-georama)", "sans-serif"],
      },
    },
  },
  plugins: [
  require("tailwindcss-animate"),
]

};

export default config;

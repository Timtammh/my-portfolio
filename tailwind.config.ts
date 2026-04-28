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
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontSize: {
        // Body text — bumped for Retina readability
        xs:   ["0.875rem",  { lineHeight: "1.5" }],
        sm:   ["1rem",      { lineHeight: "1.6" }],
        base: ["1.125rem",  { lineHeight: "1.7" }],
        lg:   ["1.25rem",   { lineHeight: "1.7" }],
        // Headings — all +20% from Tailwind defaults
        xl:   ["1.5rem",    { lineHeight: "1.4" }],
        "2xl":["1.8rem",    { lineHeight: "1.35" }],
        "3xl":["2.25rem",   { lineHeight: "1.25" }],
        "4xl":["2.7rem",    { lineHeight: "1.2" }],
        "5xl":["3.6rem",    { lineHeight: "1.1" }],
        "6xl":["4.5rem",    { lineHeight: "1.05" }],
        "7xl":["5.4rem",    { lineHeight: "1.05" }],
        "8xl":["7.2rem",    { lineHeight: "1.05" }],
        "9xl":["9.6rem",    { lineHeight: "1" }],
      },
    },
  },
  plugins: [],
};
export default config;

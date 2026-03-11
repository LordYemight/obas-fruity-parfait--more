import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)'],
        heading: ['var(--font-heading)'],
      },
      colors: {
        primary: "#E74C3C",
        secondary: "#2ECC71",
        accent: "#F39C12",
      },
    },
  },
  plugins: [],
};
export default config;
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
        bg: "#f5f4f0",
        fg: "#111110",
        muted: "#888884",
        line: "#d8d7d2",
        "tag-bg": "#eae9e4",
      },
    },
  },
  plugins: [],
};
export default config;

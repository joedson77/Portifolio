import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { ink: "#171717", cream: "#f4f1ec", lime: "#d8f36a" },
      fontFamily: { sans: ["Arial", "Helvetica", "sans-serif"], display: ["Georgia", "serif"] },
      boxShadow: { soft: "0 20px 60px rgba(0,0,0,.08)" }
    }
  },
  plugins: []
};
export default config;

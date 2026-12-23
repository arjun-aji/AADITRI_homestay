import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#3b2a20",
          brown: "#5a3d2b",
          bronze: "#b9814f",
          "bronze-hover": "#a46f40",
          cream: "#f8f4ee",
          beige: "#efe7db",
          border: "#e3d7c6",
          text: "#2b211b",
          muted: "#6f6258",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
        "card-lg": "24px",
      },
      boxShadow: {
        soft: "0 14px 40px -16px rgba(59, 42, 32, 0.14)",
        card: "0 18px 48px -20px rgba(43, 33, 27, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;

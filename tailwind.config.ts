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
        primary: {
          brown: "#6B5B4A",
          "dark-brown": "#2C2418",
          white: "#FFFFFF",
        },
        accent: {
          gold: "#C9A961",
          mint: "#A8D5BA",
        },
        neutral: {
          cream: "#FAFAF9",
          "light-beige": "#F5F5F4",
          "medium-gray": "#6B7280",
        },
      },
      fontFamily: {
        sans: ["Nunito", "Inter", "Roboto", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        heading: ["Marcellus", "Nunito", "Inter", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;

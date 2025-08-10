import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f8ff",
          100: "#dff1ff",
          200: "#bfe3ff",
          300: "#8fd0ff",
          400: "#57b8ff",
          500: "#2ea1ff",
          600: "#127fe0",
          700: "#0d63b3",
          800: "#0c4d8a",
          900: "#0f3f6e"
        }
      },
      boxShadow: {
        soft: "0 8px 24px rgba(0,0,0,0.08)"
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem"
      }
    }
  },
  plugins: [],
};
export default config;

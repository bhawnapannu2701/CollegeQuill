import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#635BFF", // Electric Indigo
          dark: "#3BA3FF",    // Cyber Blue
        },
        accent: {
          mint: "#46F0B0",
          coral: "#FF6B6B",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Sora", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-slow": "pulse 4s infinite"
      }
    }
  },
  plugins: []
};

export default config;

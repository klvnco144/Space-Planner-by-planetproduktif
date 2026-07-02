import type { Config } from "tailwindcss";

// Semua nilai warna diambil 1:1 dari file HTML original (CSS custom properties :root)
// supaya identitas visual "Space / Dark Teal / Cream" tidak berubah sama sekali.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          bg: "#03070f",
          s1: "#060e1e",
          s2: "#0a1428",
          s3: "#0f1e38",
        },
        border: {
          DEFAULT: "#1b3b41",
          alt: "#243a5a",
        },
        accent: {
          DEFAULT: "#1b3b41", // teal
          light: "#fbe9c4", // cream
        },
        text: {
          DEFAULT: "#fae9c4",
          2: "#d4c49a",
          3: "#a89a72",
          4: "#7a6e50",
        },
        status: {
          green: "#20c080",
          yellow: "#fbe9c4",
          red: "#e04040",
          purple: "#1b3b41",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        space: "12px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#060606",
        charcoal: "#111111",
        graphite: "#1b1b1b",
        ivory: "#f7f3ea",
        champagne: "#d7b46a",
        gold: "#b99649",
        bronze: "#8b7037"
      },
      boxShadow: {
        premium: "0 24px 70px rgba(0, 0, 0, 0.32)",
        gold: "0 18px 48px rgba(185, 150, 73, 0.18)"
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, rgba(215,180,106,.75), transparent)"
      },
      animation: {
        "fade-up": "fadeUp .75s ease-out both",
        "soft-pulse": "softPulse 4s ease-in-out infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        softPulse: {
          "0%, 100%": { opacity: ".55" },
          "50%": { opacity: ".95" }
        }
      }
    }
  },
  plugins: [typography]
};

export default config;

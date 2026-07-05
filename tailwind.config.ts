import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0a0a0b",
          soft: "#111114",
          card: "#141418",
          elevated: "#1a1a20",
        },
        border: {
          DEFAULT: "#26262e",
          soft: "#1e1e25",
        },
        accent: {
          DEFAULT: "#3ddc97",
          soft: "#2fb87d",
          muted: "#1f7a54",
          blue: "#5b9dff",
        },
        muted: {
          DEFAULT: "#a1a1aa",
          soft: "#71717a",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(61,220,151,0.25), 0 8px 40px -12px rgba(61,220,151,0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 30px -18px rgba(0,0,0,0.9)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;

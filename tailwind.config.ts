import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bitcoin DeFi Palette
        void: "#030304", // Background
        matter: "#0F1115", // Surface
        stardust: "#94A3B8", // Muted
        boundary: "#1E293B", // Border
        bitcoin: {
          orange: "#F7931A",
          burned: "#EA580C",
          gold: "#FFD600",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "glow-orange": "0 0 20px -5px rgba(234, 88, 12, 0.5)",
        "glow-orange-lg": "0 0 30px -5px rgba(247, 147, 26, 0.6)",
        "glow-gold": "0 0 20px rgba(255, 214, 0, 0.3)",
        "card-elevation": "0 0 50px -10px rgba(247, 147, 26, 0.1)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "spin-slow": "spin 10s linear infinite",
        "spin-slow-reverse": "spin 15s linear infinite reverse",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      backgroundImage: {
        "gradient-bitcoin": "linear-gradient(to right, #EA580C, #F7931A)",
        "gradient-gold": "linear-gradient(to right, #F7931A, #FFD600)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          950: "#050711",
          900: "#0a0d1a",
          800: "#101626",
          700: "#1a2238"
        },
        vibe: {
          blue: "#29d7ff",
          cyan: "#70f4ff",
          purple: "#8a5cf6",
          pink: "#ff4fd8",
          silver: "#d9e6f2"
        }
      },
      boxShadow: {
        glow: "0 0 45px rgba(41, 215, 255, 0.18)",
        purpleGlow: "0 0 55px rgba(138, 92, 246, 0.22)"
      },
      backgroundImage: {
        "radial-vibe": "radial-gradient(circle at 20% 10%, rgba(41,215,255,0.16), transparent 32%), radial-gradient(circle at 82% 18%, rgba(138,92,246,0.18), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // True black — bold orange/black theme
        ink: {
          DEFAULT: "#0B0B0C",
          800: "#161616",
          700: "#212121",
          600: "#2E2E2E",
        },
        // Warm off-white background
        paper: {
          DEFAULT: "#FBF8F4",
          dim: "#F1ECE3",
        },
        // Vivid orange — energy & call-to-action
        cargo: {
          DEFAULT: "#FF6A00",
          light: "#FF8F3D",
          dark: "#E05C00",
        },
        // Teal — care & reliability
        route: {
          DEFAULT: "#0EA394",
          light: "#3FC7B4",
          dark: "#0B7E70",
        },
        steel: {
          DEFAULT: "#8A94A6",
          light: "#B7BFCC",
          dark: "#5A6478",
        },
        signal: "#FFC145",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "hazard-stripes":
          "repeating-linear-gradient(45deg, var(--tw-gradient-stops))",
        "route-fade":
          "linear-gradient(180deg, transparent 0%, rgba(14,163,148,0.14) 50%, transparent 100%)",
        "cargo-fade":
          "linear-gradient(180deg, transparent 0%, rgba(255,106,61,0.14) 50%, transparent 100%)",
        "hero-glow":
          "radial-gradient(circle at 30% 20%, rgba(255,106,61,0.16), transparent 55%), radial-gradient(circle at 80% 80%, rgba(14,163,148,0.14), transparent 50%)",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.4)", opacity: "0.6" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-10px) rotate(2deg)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        blob: {
          "0%, 100%": { borderRadius: "42% 58% 65% 35% / 45% 40% 60% 55%" },
          "50%": { borderRadius: "58% 42% 35% 65% / 55% 60% 40% 45%" },
        },
      },
      animation: {
        dash: "dash 2.4s linear forwards",
        marquee: "marquee 28s linear infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
        float: "float 5s ease-in-out infinite",
        floatSlow: "floatSlow 7s ease-in-out infinite",
        gradientShift: "gradientShift 6s ease infinite",
        shimmer: "shimmer 2.5s linear infinite",
        blob: "blob 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

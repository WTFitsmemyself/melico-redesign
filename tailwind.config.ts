import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        canvas: "hsl(var(--canvas) / <alpha-value>)",
        surface: "hsl(var(--surface) / <alpha-value>)",
        elevated: "hsl(var(--elevated) / <alpha-value>)",
        ink: "hsl(var(--ink) / <alpha-value>)",
        muted: "hsl(var(--muted-ink) / <alpha-value>)",
        line: "hsl(var(--line) / <alpha-value>)",
        sun: "hsl(var(--sun) / <alpha-value>)",
        "sun-deep": "hsl(var(--sun-deep) / <alpha-value>)",
        navy: "hsl(var(--navy) / <alpha-value>)",
        pos: "hsl(var(--pos) / <alpha-value>)",
        neg: "hsl(var(--neg) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Vazirmatn", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6.5vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em", fontWeight: "800" }],
        "display-l": ["clamp(2rem, 4vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.025em", fontWeight: "800" }],
        "display-m": ["clamp(1.5rem, 2.4vw, 2rem)", { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" }],
      },
      borderRadius: {
        xl: "1.125rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
      boxShadow: {
        lift: "0 1px 2px hsl(var(--navy) / .04), 0 12px 32px -12px hsl(var(--navy) / .18)",
        "lift-lg": "0 2px 4px hsl(var(--navy) / .05), 0 32px 64px -24px hsl(var(--navy) / .28)",
        sun: "0 0 0 1px hsl(var(--sun) / .35), 0 18px 48px -18px hsl(var(--sun) / .55)",
      },
      transitionTimingFunction: {
        sun: "cubic-bezier(.22,1,.36,1)",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(50%)" } },
        shimmer: { "100%": { transform: "translateX(-100%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        breathe: { "0%,100%": { opacity: ".5", transform: "scale(1)" }, "50%": { opacity: ".9", transform: "scale(1.06)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "rise-in": { from: { transform: "translateY(12px)", opacity: "0" }, to: { transform: "none", opacity: "1" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 1.6s infinite",
        float: "float 8s ease-in-out infinite",
        breathe: "breathe 9s ease-in-out infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        "rise-in": "rise-in .5s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;

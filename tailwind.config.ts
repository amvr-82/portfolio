// تنظیمات Tailwind: رنگ‌ها از متغیرهای CSS خوانده می‌شوند تا تم روشن و تاریک ساده عوض شوند
import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: c("bg"), surface: c("surface"), surface2: c("surface2"), ink: c("ink"), muted: c("muted"), accent: c("accent"), line: c("line"), pop: c("pop") },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-peyda)", "sans-serif"],
        sans: ["var(--font-body)", "var(--font-peyda)", "sans-serif"],
        mono: ["var(--font-mono)", "var(--font-peyda)", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;

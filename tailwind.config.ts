import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { blue: "#003F78", orange: "#F25C19", ink: "#17202A", cream: "#F8F6F1" }
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"]
      },
      boxShadow: { float: "0 12px 32px rgba(0,63,120,.12)" }
    }
  },
  plugins: []
} satisfies Config;

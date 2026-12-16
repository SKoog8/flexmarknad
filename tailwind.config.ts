import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Djup petrol för text och mörka ytor, elgrönt för länkar och accenter,
        // limegrönt "frekvens"-ljus för siffror mot mörk bakgrund.
        ink: "#0d2a2c",
        deep: { DEFAULT: "#0d2a2c", light: "#173b3e" },
        grid: { DEFAULT: "#0b7a5e", dark: "#075c47" },
        volt: { DEFAULT: "#c8f03c", dark: "#a9d41c" },
        sun: "#ffc23d",
        paper: { DEFAULT: "#f4f6f1", dark: "#dfe4da" },
        mint: "#e2f2ea",
        sky: "#e2edf6",
        butter: "#fff3d3",
        clay: "#fde6dc",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

// Each color resolves through a CSS variable holding "R G B" (space-separated,
// no commas) so Tailwind's opacity modifiers (e.g. bg-ink/50) keep working,
// and so swapping the variable's value per [data-theme] swaps the whole
// palette at runtime without rebuilding any CSS.
const themedColor = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: themedColor("--c-ink"),
        "ink-deep": themedColor("--c-ink-deep"),
        paper: themedColor("--c-paper"),
        "paper-dim": themedColor("--c-paper-dim"),
        brass: themedColor("--c-brass"),
        "brass-bright": themedColor("--c-brass-bright"),
        oxblood: themedColor("--c-oxblood"),
        "on-ink": themedColor("--c-on-ink"),
        "on-ink-dim": themedColor("--c-on-ink-dim"),
        "on-paper": themedColor("--c-on-paper"),
        "on-paper-dim": themedColor("--c-on-paper-dim"),
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      maxWidth: {
        sheet: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;

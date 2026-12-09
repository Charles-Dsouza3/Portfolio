import type { ThemeName } from "@/components/ThemeProviderClient";

// Mirrors the --c-brass / --c-ink values in app/globals.css. Three.js materials
// need actual numbers, not CSS custom properties, so this duplicates those
// values on purpose — if you change a theme's palette in globals.css, update
// the matching entry here too.
export const sceneColors: Record<ThemeName, { accent: string; bg: string }> = {
  blueprint: { accent: "#c99a45", bg: "#0f2340" },
  terminal: { accent: "#36e38f", bg: "#05120b" },
  paper: { accent: "#704a0a", bg: "#f6f1e4" },
};

"use client";

import { ThemeProvider } from "next-themes";

export const THEMES = ["blueprint", "terminal", "paper"] as const;
export type ThemeName = (typeof THEMES)[number];

export default function ThemeProviderClient({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="data-theme"
      defaultTheme="blueprint"
      themes={[...THEMES]}
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      {children}
    </ThemeProvider>
  );
}

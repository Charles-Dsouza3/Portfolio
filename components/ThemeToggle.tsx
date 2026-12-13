"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { THEMES, type ThemeName } from "./ThemeProviderClient";

const LABELS: Record<ThemeName, string> = {
  blueprint: "Blueprint",
  terminal: "Terminal",
  paper: "Paper",
};

// The toggle is rendered twice (desktop bar and mobile menu). Each copy needs
// its own layoutId, otherwise the active pill animates between the two copies.
export default function ThemeToggle({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const { theme, setTheme } = useTheme();
  // next-themes can't know the real theme until after hydration (it reads
  // localStorage client-side), so we render a neutral placeholder until
  // mounted rather than guess — this avoids a server/client mismatch instead
  // of papering over one with suppressHydrationWarning.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const active = (mounted ? theme : "blueprint") as ThemeName;

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="flex max-w-full items-center gap-0.5 rounded-sm border border-on-ink/20 p-0.5 font-mono text-[10px] uppercase tracking-wider"
    >
      {THEMES.map((t) => {
        const isActive = mounted && active === t;
        return (
          <button
            key={t}
            role="radio"
            aria-checked={isActive}
            onClick={() => setTheme(t)}
            className="relative rounded-sm px-3 py-2.5 text-on-ink-dim transition-colors data-[active=true]:text-ink-deep md:px-2.5 md:py-1.5"
            data-active={isActive}
          >
            {isActive && (
              <motion.span
                layoutId={`theme-pill-${variant}`}
                className="absolute inset-0 rounded-sm bg-brass"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">{LABELS[t]}</span>
          </button>
        );
      })}
    </div>
  );
}

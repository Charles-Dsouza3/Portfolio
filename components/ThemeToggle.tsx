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

export default function ThemeToggle() {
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
      className="flex items-center gap-0.5 border border-on-ink/20 rounded-sm p-0.5 font-mono text-[10px] tracking-wider uppercase"
    >
      {THEMES.map((t) => {
        const isActive = mounted && active === t;
        return (
          <button
            key={t}
            role="radio"
            aria-checked={isActive}
            onClick={() => setTheme(t)}
            className="relative px-2.5 py-1.5 rounded-sm text-on-ink-dim data-[active=true]:text-ink-deep transition-colors"
            data-active={isActive}
          >
            {isActive && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 bg-brass rounded-sm"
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

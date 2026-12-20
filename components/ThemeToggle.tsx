"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { revealTheme } from "./themeReveal";
import { useTheme } from "next-themes";
import { THEMES } from "./ThemeProviderClient";
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="switch" role="group" aria-label="Choose a theme">
      {THEMES.map((t) => (
        <button
          key={t}
          className={t}
          title={t[0]?.toUpperCase() + t.slice(1)}
          aria-label={t + " theme"}
          aria-pressed={mounted ? theme === t : undefined}
          onClick={(event) => {
            void revealTheme(event.currentTarget, () => {
              flushSync(() => setTheme(t));
            });
          }}
        >
          <i />
        </button>
      ))}
    </div>
  );
}

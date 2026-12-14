"use client";
import { useTheme } from "next-themes";
import { THEMES } from "./ThemeProviderClient";
export default function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <div className="switch" role="group" aria-label="Choose a theme">
      {THEMES.map((t) => (
        <button
          key={t}
          className={t}
          title={t[0]?.toUpperCase() + t.slice(1)}
          aria-label={t + " theme"}
          onClick={() => setTheme(t)}
        >
          <i />
        </button>
      ))}
    </div>
  );
}

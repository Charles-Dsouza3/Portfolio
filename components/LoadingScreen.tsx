"use client";

import { motion } from "framer-motion";

export default function LoadingScreen({ pct, label }: { pct: number; label: string }) {
  // Monogram traced via stroke-dashoffset, driven by the same real pct as the
  // bar below — not a separate decorative animation running on its own clock.
  const dash = 240;
  const offset = dash - (dash * pct) / 100;

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-ink gap-7"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="88"
          height="88"
          rx="4"
          fill="none"
          stroke="rgb(var(--c-on-ink))"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <path
          d="M28 30 h18 a14 14 0 0 1 0 28 h-18 Z M28 30 v28 M58 30 h12"
          fill="none"
          stroke="rgb(var(--c-brass-bright))"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dash}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.35s ease" }}
        />
      </svg>

      <div className="w-56 h-px bg-on-ink/15 overflow-hidden rounded-full">
        <div
          className="h-full bg-brass-bright"
          style={{ width: `${pct}%`, transition: "width 0.35s ease" }}
        />
      </div>

      <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-on-ink-dim flex items-center gap-3">
        <span aria-live="polite">{label}</span>
        <span className="text-brass-bright tabular-nums">{pct}%</span>
      </div>
    </motion.div>
  );
}

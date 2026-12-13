"use client";

import { motion } from "framer-motion";

export default function LoadingScreen({ pct, label }: { pct: number; label: string }) {
  // Monogram traced via stroke-dashoffset, driven by the same real pct as the
  // bar below — not a separate decorative animation running on its own clock.
  const dash = 240;
  const offset = dash - (dash * pct) / 100;

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      // fixed + inset-0 pins it to the screen; h-[100dvh] keeps it exactly one
      // screen tall even while a phone's address bar is expanding or collapsing.
      // overflow-hidden and max-w-full mean nothing inside can ever push it wider.
      className="fixed inset-0 z-[999] flex h-[100dvh] w-full max-w-full flex-col items-center justify-center gap-6 overflow-hidden bg-ink px-6 sm:gap-7"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
        aria-hidden="true"
      >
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

      {/* Bar width follows the screen on small phones instead of a fixed 224px. */}
      <div className="h-px w-[min(14rem,70vw)] overflow-hidden rounded-full bg-on-ink/15">
        <div
          className="h-full bg-brass-bright"
          style={{ width: `${pct}%`, transition: "width 0.35s ease" }}
        />
      </div>

      <div className="flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-on-ink-dim sm:text-[11px] sm:tracking-[0.2em]">
        <span aria-live="polite">{label}</span>
        <span className="tabular-nums text-brass-bright">{pct}%</span>
      </div>
    </motion.div>
  );
}

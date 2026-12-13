"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navLinks } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The desktop bar needs about 1000px (brand + theme toggle + six links), so
  // the collapsed menu is used up to the lg breakpoint, which also covers
  // tablets in portrait where the full bar used to overflow.
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-on-ink/10 bg-ink/[.86] backdrop-blur-sm">
      <div className="relative mx-auto flex h-16 max-w-sheet items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 font-mono text-[13px] tracking-wide">
          <motion.span
            className="inline-block h-1.5 w-1.5 rounded-full bg-brass"
            aria-hidden="true"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          C. DSOUZA · ENG.
        </a>

        <div className="hidden lg:block">
          <ThemeToggle variant="desktop" />
        </div>

        <nav
          id="mobileNav"
          className={`${
            open ? "flex" : "hidden"
          } absolute left-0 right-0 top-full max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-b border-on-ink/10 bg-ink-deep lg:static lg:flex lg:max-h-none lg:flex-row lg:gap-8 lg:overflow-visible lg:border-0 lg:bg-transparent`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener" : undefined}
              onClick={() => setOpen(false)}
              className="group relative border-b border-on-ink/10 px-5 py-4 font-mono text-[11.5px] uppercase tracking-widest text-on-ink-dim transition-colors hover:text-on-ink lg:border-0 lg:px-0 lg:py-1"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 hidden h-px w-0 bg-brass transition-all group-hover:w-full lg:block" />
            </a>
          ))}
          <div className="px-5 py-4 lg:hidden">
            <ThemeToggle variant="mobile" />
          </div>
        </nav>

        <button
          className="-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="mobileNav"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-px w-5.5 bg-on-ink transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
          />
          <span className={`block h-px w-5.5 bg-on-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`block h-px w-5.5 bg-on-ink transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>
    </header>
  );
}

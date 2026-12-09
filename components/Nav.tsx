"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { navLinks } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink/[.86] backdrop-blur-sm border-b border-on-ink/10">
      <div className="max-w-sheet mx-auto px-5 sm:px-8 h-16 flex items-center justify-between relative gap-4">
        <a href="#top" className="font-mono text-[13px] tracking-wide flex items-center gap-2.5 shrink-0">
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-brass inline-block"
            aria-hidden="true"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          C. DSOUZA · ENG.
        </a>

        <div className="hidden md:block">
          <ThemeToggle />
        </div>

        <nav
          id="mobileNav"
          className={`${
            open ? "flex" : "hidden"
          } md:flex flex-col md:flex-row gap-0 md:gap-8 absolute md:static top-full left-0 right-0 bg-ink-deep md:bg-transparent border-b md:border-0 border-on-ink/10`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener" : undefined}
              onClick={() => setOpen(false)}
              className="font-mono text-[11.5px] tracking-widest uppercase text-on-ink-dim hover:text-on-ink transition-colors px-5 md:px-0 py-4 md:py-1 border-b md:border-0 border-on-ink/10 relative group"
            >
              {link.label}
              <span className="hidden md:block absolute left-0 -bottom-0.5 h-px w-0 bg-brass group-hover:w-full transition-all" />
            </a>
          ))}
          <div className="md:hidden px-5 py-4">
            <ThemeToggle />
          </div>
        </nav>

        <button
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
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

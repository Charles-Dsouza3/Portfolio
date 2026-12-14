"use client";
import { useState } from "react";
import { navLinks } from "@/data/portfolio";
import Music from "./Music";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#top"
          className="brand"
          aria-label="Charles Dsouza home"
          onClick={() => setOpen(false)}
        >
          CD<span>.</span>
        </a>
        <nav id="menu" className={open ? "open" : ""}>
          {navLinks
            .filter((link) => link.href !== "#contact")
            .map((link) => (
              <a
                key={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener" : undefined}
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
        </nav>
        <ThemeToggle />
        <Music />
        <a
          className="pill contact"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk ↗
        </a>
        <button
          aria-expanded={open}
          aria-controls="menu"
          className="burger"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}

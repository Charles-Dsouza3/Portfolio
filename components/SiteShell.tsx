"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import LoadingScreen from "./LoadingScreen";
import type { ThemeName } from "./ThemeProviderClient";

const SceneBackground = dynamic(() => import("./SceneBackground"), { ssr: false });

const SESSION_KEY = "portfolio-splash-shown";

// Safety net: the splash can never hold the page for longer than this, even if
// a milestone never fires (slow mobile network, blocked WebGL chunk, etc.).
const MAX_SPLASH_MS = 7000;

type Milestone = "scene" | "fonts" | "window";
const LABELS: Record<Milestone | "start", string> = {
  start: "Compiling render pipeline",
  scene: "Loading type system",
  fonts: "Finalizing assets",
  window: "Ready",
};
const ORDER: Milestone[] = ["scene", "fonts", "window"];

// sessionStorage can throw (private mode, blocked storage), so never let it
// take the page down with it.
function readSeen(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}
function writeSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* ignore */
  }
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [decided, setDecided] = useState(false);
  const [show, setShow] = useState(false);
  const [done, setDone] = useState<Record<Milestone, boolean>>({ scene: false, fonts: false, window: false });
  const markedReady = useRef(false);

  // Decide once, on mount, whether to show the splash at all: skip it outright
  // for reduced-motion preference, and skip it for a repeat visit in the same
  // tab session rather than replaying it on every reload.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = readSeen();
    if (reduced || seen) {
      setShow(false);
    } else {
      setShow(true);
    }
    setDecided(true);
  }, []);

  // Lock scroll only while the splash actually covers the page, and always
  // release it again, whether that's because loading finished or because we
  // skipped the splash for this visit.
  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  // Failsafe so a visitor is never stuck behind the splash.
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => {
      writeSeen();
      setShow(false);
    }, MAX_SPLASH_MS);
    return () => clearTimeout(t);
  }, [show]);

  useEffect(() => {
    if (!show) return;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setDone((d) => ({ ...d, fonts: true })));
    } else {
      setDone((d) => ({ ...d, fonts: true }));
    }

    if (document.readyState === "complete") {
      setDone((d) => ({ ...d, window: true }));
    } else {
      const onLoad = () => setDone((d) => ({ ...d, window: true }));
      window.addEventListener("load", onLoad, { once: true });
      return () => window.removeEventListener("load", onLoad);
    }
  }, [show]);

  useEffect(() => {
    if (!show) return;
    const completedCount = ORDER.filter((m) => done[m]).length;
    if (completedCount === ORDER.length && !markedReady.current) {
      markedReady.current = true;
      writeSeen();
      const t = setTimeout(() => setShow(false), 400);
      return () => clearTimeout(t);
    }
  }, [done, show]);

  const completedCount = ORDER.filter((m) => done[m]).length;
  const pct = Math.round((completedCount / ORDER.length) * 100);
  const lastMilestone = ORDER[completedCount - 1];
  const label = lastMilestone ? LABELS[lastMilestone] : LABELS.start;

  return (
    <>
      {/* Real content mounts immediately regardless of the overlay above it —
          nothing here is gated behind the splash, so a crawler, a screen
          reader, or a reduced-motion visitor sees the actual page at once. */}
      {children}

      {decided && (
        <SceneBackground
          theme={(resolvedTheme as ThemeName) ?? "blueprint"}
          onReady={() => setDone((d) => ({ ...d, scene: true }))}
        />
      )}

      <AnimatePresence>
        {show && <LoadingScreen key="loading" pct={pct} label={label} />}
      </AnimatePresence>
    </>
  );
}

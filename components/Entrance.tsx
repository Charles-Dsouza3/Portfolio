"use client";

import { createContext, useEffect, useRef, useState, type ReactNode } from "react";
import { drawOrbit } from "./orbit";
import "./entrance.css";

export const Entering = createContext(false);

export default function Entrance({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<"ready" | "launch" | "done">("ready");
  const canvas = useRef<HTMLCanvasElement>(null);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    page.current!.inert = stage !== "done";
    if (stage === "done") return;
    if (location.hash) {
      setStage("done");
      return;
    }
    if (stage === "launch") {
      const node = page.current!;
      function finish(event?: AnimationEvent) {
        if (event && (event.target !== node || event.animationName !== "expand-portfolio")) return;
        setStage("done");
        page.current!.inert = false;
        page.current?.focus({ preventScroll: true });
      }
      node.addEventListener("animationend", finish);
      node.addEventListener("animationcancel", finish);
      const timer = window.setTimeout(finish, 2200);
      return () => {
        clearTimeout(timer);
        node.removeEventListener("animationend", finish);
        node.removeEventListener("animationcancel", finish);
      };
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        enter();
      }
    }
    window.addEventListener("keydown", key);
    const stop = drawOrbit(canvas.current!);
    return () => {
      stop();
      window.removeEventListener("keydown", key);
    };
  }, [stage]);

  function enter() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage("done");
      requestAnimationFrame(() => page.current?.focus({ preventScroll: true }));
    } else setStage("launch");
  }

  return (
    <>
      {stage !== "done" && (
        <div className="cd-entrance" data-stage={stage} role="dialog" aria-modal="true" aria-label="Charles Dsouza portfolio">
          <canvas ref={canvas} aria-hidden="true" />
          <button type="button" onClick={enter} disabled={stage === "launch"} aria-label="Enter Charles Dsouza’s portfolio">
            <svg viewBox="0 0 360 110" aria-hidden="true">
              <defs>
                <linearGradient id="alloy" x1="0" y1="0" x2="1" y2=".18">
                  <stop stopColor="#31768d" />
                  <stop offset=".42" stopColor="#83bdcd" />
                  <stop offset=".82" stopColor="#e8f6ff" />
                  <stop offset="1" stopColor="#94bbd5" />
                </linearGradient>
              </defs>
              <g fill="url(#alloy)" stroke="#b5ebff" strokeOpacity=".38" strokeWidth=".8">
                <path d="M172 34C161 14 129 4 91 4 45 4 13 22 9 51L1 55 9 59C14 88 47 106 94 106 130 106 161 94 172 76L147 76C135 87 115 92 94 92 58 92 36 76 36 55S58 18 94 18C115 18 136 23 147 34Z"/>
                <ellipse cx="95" cy="55" rx="14" ry="5.5"/>
                <path d="M192 5H258C311 5 345 23 350 51L359 55 350 59C345 87 310 105 258 105H192V29L218 47V90H258C299 90 323 76 323 55S299 20 258 20H212Z"/>
              </g>
            </svg>
            <span>PRESS <kbd>Enter</kbd> TO INITIALIZE</span>
          </button>
        </div>
      )}
      <div ref={page} className="portfolio-page" tabIndex={-1}>
        <Entering.Provider value={stage !== "done"}>{children}</Entering.Provider>
      </div>
    </>
  );
}

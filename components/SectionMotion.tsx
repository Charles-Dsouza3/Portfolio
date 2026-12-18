"use client";

import { useEffect, useRef } from "react";
import "./sections.css";

// Keep the snap target stationary. Only animate the content inside it.
function reveal(panel: HTMLElement, forward: boolean, viewport: number) {
  const height = panel.offsetHeight;
  const visible = Math.min(height, viewport);
  // On a long panel, reveal the end the visitor is actually entering.
  const center = forward ? visible * .57 : height - visible * .57;
  const half = visible * (forward ? .085 : .055);
  const side = forward ? 40 : 30;
  const origin = `50% ${center}px`;
  return panel.animate(
    [
      {
        clipPath: `inset(${center-half}px ${side}% ${height-center-half}px round 22px)`,
        transform: forward ? "translateY(24px) scale(.78)" : "translateY(-20px) scale(.86)",
        transformOrigin: origin,
        opacity: .28,
      },
      {
        clipPath: "inset(-12% -12% -12% round 0px)",
        transform: "translateY(0) scale(1)",
        transformOrigin: origin,
        opacity: 1,
      },
    ],
    {
      id: forward ? "chapter-next" : "chapter-previous",
      duration: 820,
      easing: "cubic-bezier(.65,0,.18,1)",
    },
  );
}

export default function SectionMotion() {
  const backdrop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const layer = backdrop.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".chapter"));
    const header = document.querySelector("header");
    let current = 0;
    let lastY = window.scrollY;
    let frame = 0;
    let animation: Animation | undefined;

    function update(animate: boolean) {
      frame = 0;
      const top = header?.offsetHeight ?? 0;
      const viewport = innerHeight - top;
      const bounds = sections[current]?.getBoundingClientRect();
      if (!bounds) return;
      // Begin as the incoming edge appears, before text scrolls into view.
      // Keep the current chapter throughout its entire readable height.
      const margin = viewport * .12;
      const delta = window.scrollY - lastY;
      lastY = window.scrollY;
      const line = !animate ? top + viewport / 2
        : delta > 0 && bounds.bottom < innerHeight - margin
        ? innerHeight - margin
        : delta < 0 && bounds.top > top + margin ? top + margin : null;
      if (line === null) return;
      const next = sections.findIndex((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
      });
      if (next < 0 || next === current) return;
      const forward = next > current;
      const outgoing = sections[current]?.querySelector<HTMLElement>("[data-sky]");
      current = next;
      layer.hidden = true;
      animation?.cancel();
      const panel = sections[next]?.firstElementChild;
      if (animate && !motion.matches && panel instanceof HTMLElement) {
        // Fill the cutout with only the last scene, never a global video.
        if (outgoing) {
          layer.dataset.sky = outgoing.dataset.sky;
          layer.hidden = false;
        }
        animation = reveal(panel, forward, viewport);
        animation.onfinish = () => { layer.hidden = true; };
      }
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(() => update(true));
    }
    function reset() {
      cancelAnimationFrame(frame);
      animation?.cancel();
      layer.hidden = true;
      update(false);
    }
    reset();
    window.addEventListener("scroll", onScroll, { passive: true });
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      animation?.cancel();
      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return <div ref={backdrop} className="sky previous-sky" hidden aria-hidden="true" />;
}

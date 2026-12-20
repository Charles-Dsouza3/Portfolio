"use client";

import { useEffect, useRef } from "react";
import { planFlight } from "./flight";
import type { observatory } from "./observatory";

function fly(canvas: HTMLCanvasElement, model: NonNullable<ReturnType<typeof observatory>>) {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const page = canvas.closest<HTMLElement>(".portfolio-page")!;
  const pause = page.querySelector(".art .pause")!;
  let frame = 0, last = 0, seconds = 0;
  let hover = 0, mx = -1000, my = -1000, dx = 0, dy = 0;
  let focusAt = -1;
  let at = planFlight();
  let changed = true, paused = false, previous = -1;

  function resize() {
    at = planFlight();
    const pixels = Math.round(Math.min(900, (innerWidth <= 900 ? 235 : Math.min(570, innerWidth * .44)) * devicePixelRatio));
    if (canvas.width !== pixels) model.resize(pixels);
    changed = true;
    wake();
  }

  function wake() {
    if (!frame && !document.hidden && !page.inert) frame = requestAnimationFrame(draw);
  }
  function draw(time: number) {
    frame = 0;
    if (!paused) wake();
    const scroll = window.scrollY;
    // Only redraw at full refresh rate during a flight. The idle drift is
    // deliberately slow, and shares the hero's pause control.
    if (scroll === previous && !changed && (paused || time - last < 33)) return;
    const dt = Math.min((time - last) / 1000, .06);
    last = time;
    previous = scroll;
    changed = false;
    if (!paused) seconds += dt;
    const point = at(scroll);
    const { size, x, y } = point;
    const pose = { ...point.pose };
    const distance = Math.max(size * .65, 80);
    const u = (mx - x) / distance, v = (my - y) / distance;
    const near = Math.max(0, 1 - Math.hypot(u, v) * .7);
    const damping = 1 - Math.exp(-dt * 7);
    if (!paused) {
      hover += (near - hover) * damping;
      dx += (u * near - dx) * damping;
      dy += (v * near - dy) * damping;
    }
    pose.yaw += dx * .88 + .085 * Math.sin(seconds * .62);
    pose.pitch += dy * .88 + .06 * Math.cos(seconds * .51);
    pose.roll += .05 * Math.sin(seconds * .82);
    const drift = Math.sin(seconds * 1.1) * size * .015;
    // A change in the selected project makes the instrument refocus.
    const focus = Math.sin(Math.min(1, (seconds - focusAt) / .62) * Math.PI) ** 2;
    pose.focus *= 1 - focus * .7;
    const appear = 1 - (1 - Math.min(seconds / .8, 1)) ** 3;
    canvas.style.transform = `translate3d(${x}px,${y + drift}px,0) scale(${size * (.6 + .4 * appear) / 500})`;
    canvas.style.opacity = String(point.opacity * appear);
    model.render(pose, seconds, Math.max(hover, focus));
  }
  function sync() {
    paused = pause.getAttribute("aria-pressed") === "true";
    cancelAnimationFrame(frame);
    frame = 0;
    changed = true;
    wake();
  }
  const mutations = new MutationObserver(sync);
  mutations.observe(page, { attributeFilter: ["inert"] });
  mutations.observe(pause, { attributeFilter: ["aria-pressed"] });
  mutations.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const gallery = new MutationObserver(() => { if (!paused) focusAt = seconds; });
  gallery.observe(page.querySelector("#projects .gallery")!, { subtree: true, attributeFilter: ["aria-current"] });
  const sizes = new ResizeObserver(resize);
  page.querySelectorAll<HTMLElement>(".chapter, .chapter .wrap, header").forEach(el => sizes.observe(el));
  window.addEventListener("resize", resize, options);
  document.addEventListener("scroll", wake, { ...options, passive: true });
  window.addEventListener("pointerdown", e => { mx = e.clientX; my = e.clientY; }, options);
  window.addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, options);
  function reset() { mx = my = -1000; }
  document.addEventListener("pointerleave", reset, options);
  window.addEventListener("pointerup", e => { if (e.pointerType !== "mouse") reset(); }, options);
  window.addEventListener("pointercancel", reset, options);
  document.addEventListener("visibilitychange", sync, options);
  resize();
  sync();
  return () => {
    controller.abort();
    sizes.disconnect();
    mutations.disconnect();
    gallery.disconnect();
    cancelAnimationFrame(frame);
    model.dispose();
  };
}

export default function Satellite() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = ref.current!;
    let stop: (() => void) | undefined;
    let disposed = false;
    async function setup() {
      if (motion.matches) {
        stop?.();
        stop = undefined;
        canvas.style.opacity = "0";
        return;
      }
      const { observatory } = await import("./observatory");
      if (disposed || motion.matches || stop) return;
      const model = observatory(canvas);
      if (model) stop = fly(canvas, model);
    }
    setup();
    motion.addEventListener("change", setup);
    return () => {
      disposed = true;
      motion.removeEventListener("change", setup);
      stop?.();
    };
  }, []);
  return <canvas className="satellite" ref={ref} aria-hidden="true" />;
}

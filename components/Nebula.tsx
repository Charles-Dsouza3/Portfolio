"use client";

import { useEffect, useRef } from "react";
import { watchCanvasPalette } from "./canvasPalette";

type Scene = "azure" | "midnight" | "nebula" | "jade" | "iris" | "twilight";

export default function Nebula({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const world = canvas.closest<HTMLElement>(".world")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const starfield = scene === "jade";
    const stars = Array.from({ length: starfield ? 640 : 480 }, () => ({
      x: Math.random(), y: Math.random(), phase: Math.random() * 6.28,
      depth: Math.random() ** 2,
    }));
    let width = 0, height = 0, frame = 0, last = 0, timer = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0, energy = 0;
    let visible = false, active = false;
    let tint = "";
    const stopPalette = watchCanvasPalette(canvas, style => { tint = style.color; });

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(1.5, devicePixelRatio, Math.sqrt(3_000_000 / (width * height)));
      if (canvas.width === Math.round(width * ratio) && canvas.height === Math.round(height * ratio)) return;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function draw(time: number) {
      frame = requestAnimationFrame(draw);
      // Keep ambient drift quiet. Track touch and pointer motion at the
      // screen's refresh rate, with the same response on 60 and 120 Hz.
      if (!active && energy < .01 && time - last < 40) return;
      const elapsed = Math.min(50, time - last);
      last = time;
      const t = time / 1000;
      const follow = 1 - Math.exp(-elapsed / 85);
      energy += ((active ? 1 : 0) - energy) * (1 - Math.exp(-elapsed / 190));
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      const radius = Math.min(220, width * .33);
      const count = Math.min(stars.length, Math.round(width * height / (starfield ? 1550 : 2300)));
      const c = ctx!;
      c.clearRect(0, 0, width, height);
      c.fillStyle = tint;
      c.strokeStyle = tint;
      if (energy > .01) {
        const glow = c.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, tint);
        glow.addColorStop(1, "transparent");
        c.globalAlpha = .075 * energy;
        c.fillStyle = glow;
        c.fillRect(x-radius, y-radius, radius*2, radius*2);
        c.fillStyle = tint;
      }
      let previous: [number, number] | undefined;
      for (let i = 0; i < count; i++) {
        const star = stars[i]!;
        const { depth, phase } = star;
        const wave = Math.sin(t * .8 + phase);
        let sx = star.x * width + wave * 4 * depth;
        let sy = star.y * height + Math.cos(t * .5 + phase) * 5;
        const dx = sx-x, dy = sy-y;
        const distance = energy < .01 ? radius : Math.hypot(dx, dy);
        const influence = energy * Math.max(0, 1 - distance/radius);
        const size = .65 + depth * 1.2 + influence * 1.15;
        c.globalAlpha = .12 + depth * .25 + wave * .06 + influence * .5;
        if (influence > .01) {
          const strength = influence * (.4 + depth);
          switch (scene) {
            case "azure": // Curl the dust around the pointer.
              sx -= dy * strength;
              sy += dx * strength;
              break;
            case "midnight": // Lift a spray of blue streaks.
              sy -= 45 * strength;
              sx += 12 * wave * strength;
              c.fillRect(sx, sy, 1, 12 * strength);
              break;
            case "nebula": // Four-point diffraction sparkles.
              c.fillRect(sx - 8*strength, sy, 16*strength, 1);
              c.fillRect(sx, sy - 8*strength, 1, 16*strength);
              break;
            case "jade": // Connect local points into a constellation.
              c.beginPath();
              c.moveTo(sx, sy);
              if (previous && Math.hypot(previous[0]-sx, previous[1]-sy) < radius*.65) {
                c.lineTo(...previous);
              } else if (distance < radius*.52) c.lineTo(x, y);
              c.lineWidth = .7 * influence;
              c.stroke();
              previous = [sx, sy];
              break;
            case "iris": {
              const ripple = Math.sin(distance*.068 - t*3) * strength * 15 / Math.max(1, distance);
              sx += dx * ripple;
              sy += dy * ripple;
              break;
            }
            case "twilight": // Draw stardust toward the contact point.
              sx -= dx * influence * 1.35;
              sy -= dy * influence * 1.35;
              break;
          }
        }
        c.fillRect(sx-size/2, sy-size/2, size, size);
      }
    }

    function leave() { active = false; }
    function pointerLeave(event: PointerEvent) {
      // Touch generates pointerleave on lift. Let its short pulse finish.
      if (event.pointerType === "mouse") leave();
    }
    function point(event: PointerEvent) {
      if (!visible || reduced.matches) return;
      const rect = canvas.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (energy < .02) {
        x = targetX;
        y = targetY;
        energy = .45;
      }
      active = true;
      clearTimeout(timer);
      if (event.pointerType !== "mouse") timer = window.setTimeout(leave, 650);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !reduced.matches) {
        resize();
        frame = requestAnimationFrame(draw);
      } else {
        leave();
        energy = 0;
        ctx!.clearRect(0, 0, width, height);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    }, { rootMargin: `-${document.querySelector("header")?.offsetHeight ?? 0}px 0px 0px` });
    observer.observe(canvas);
    const sizes = new ResizeObserver(() => { if (visible) resize(); });
    sizes.observe(canvas);
    world.addEventListener("pointermove", point);
    world.addEventListener("pointerdown", point);
    world.addEventListener("pointerleave", pointerLeave);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      stopPalette();
      observer.disconnect();
      sizes.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      world.removeEventListener("pointermove", point);
      world.removeEventListener("pointerdown", point);
      world.removeEventListener("pointerleave", pointerLeave);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [scene]);

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-field">
        <canvas ref={ref} />
      </div>
    </div>
  );
}

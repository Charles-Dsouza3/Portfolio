"use client";
import { useEffect, useRef } from "react";
import { watchCanvasPalette } from "./canvasPalette";

export default function StarFallback({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sky = document.createElement("canvas");
    sky.width = sky.height = 1200;
    const bg = sky.getContext("2d")!;
    let beam: CanvasGradient;
    function paintSky(style: CSSStyleDeclaration) {
      const accent = style.getPropertyValue("--accent").trim();
      const corona = style.getPropertyValue("--corona").trim();
      bg.clearRect(0, 0, 1200, 1200);
      bg.globalAlpha = 1;
      const halo = bg.createRadialGradient(600, 600, 60, 600, 600, 600);
      halo.addColorStop(0, "#a7d8ff");
      halo.addColorStop(0.1, accent);
      halo.addColorStop(0.38, corona);
      halo.addColorStop(1, "transparent");
      bg.fillStyle = halo;
      bg.fillRect(0, 0, 1200, 1200);
      let seed = 7;
      function random() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      for (let i = 0; i < 4300; i++) {
        const x = random() * 1200,
          y = random() * 1200;
        const radius = Math.hypot(x - 600, y - 600);
        bg.globalAlpha = Math.max(0, 1 - radius / 600) * random();
        bg.fillStyle = accent;
        const size = 0.5 + 3 * random() ** 6;
        bg.fillRect(x, y, size, size);
      }
      beam = ctx.createLinearGradient(0, 0, 500, 0);
      beam.addColorStop(0, "white");
      beam.addColorStop(0.55, accent);
      beam.addColorStop(1, "transparent");
      refresh();
    }
    const core = ctx.createRadialGradient(-23, -20, 0, 0, 0, 77);
    core.addColorStop(0, "#fff");
    core.addColorStop(0.6, "#8ecaff");
    core.addColorStop(0.91, "#d2f4ff");
    core.addColorStop(1, "white");
    let frame = 0,
      last = 0,
      visible = false,
      target = 0,
      tilt = 0;
    function draw(time: number) {
      if (!visible) return;
      if (!paused && !reduced.matches) frame = requestAnimationFrame(draw);
      const delta = last ? Math.min(40, time - last) : 0;
      if (!paused && !reduced.matches)
        phase.current += delta * 0.009;
      last = time;
      const t = phase.current;
      tilt += (target - tilt) * (1 - Math.pow(.925, delta * .06));
      ctx.setTransform(el.width / 1000, 0, 0, el.height / 1000, 0, 0);
      ctx.clearRect(0, 0, 1000, 1000);
      ctx.drawImage(sky, 0, 0, 1000, 1000);
      ctx.translate(500, 500);
      ctx.rotate(-0.52 + tilt);
      ctx.save();
      ctx.rotate(0.23 * Math.sin(t));
      ctx.scale(0.94 + 0.06 * Math.cos(t * 2), 1);
      for (let side = 0; side < 2; side++) {
        ctx.rotate(Math.PI);
        ctx.fillStyle = beam;
        for (const width of [32, 15, 6, 2]) {
          ctx.globalAlpha = 2 / width;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(500, -width);
          ctx.lineTo(500, width);
          ctx.fill();
        }
      }
      ctx.restore();
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, 77, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(t);
      for (let i = 0; i < 100; i++) {
        ctx.strokeStyle = "rgba(255,255,255,.45)";
        ctx.beginPath();
        ctx.arc(0, 0, 5 + i * 0.69, i * 13, i * 13 + 0.3 + Math.sin(i) * 0.2);
        ctx.stroke();
      }
    }
    function refresh() {
      cancelAnimationFrame(frame);
      el.width = el.height = Math.min(
        1500,
        Math.round(el.clientWidth * devicePixelRatio),
      );
      last = 0;
      draw(0);
    }
    function move(e: PointerEvent) {
      const rect = el.getBoundingClientRect();
      target = (e.clientY - rect.top) / rect.height - 0.5;
    }
    const stopPalette = watchCanvasPalette(el, paintSky);
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      refresh();
    });
    observer.observe(el);
    window.addEventListener("resize", refresh);
    reduced.addEventListener("change", refresh);
    el.addEventListener("pointermove", move);
    return () => {
      stopPalette();
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", refresh);
      reduced.removeEventListener("change", refresh);
      el.removeEventListener("pointermove", move);
    };
  }, [paused]);
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Rapidly rotating neutron star with sweeping polar beams"
    />
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

// A tube around a trefoil. Two neighbouring samples give the tangent,
// so each ring of particles stays perpendicular to the curve.
function curve(t: number) {
  const radius = 2 + Math.cos(3 * t);
  return [
    radius * Math.cos(2 * t),
    radius * Math.sin(2 * t),
    Math.sin(3 * t),
  ] as const;
}
function sculpture(rings: number) {
  const points = [];
  for (let i = 0; i < rings; i++) {
    const t = (i * 2 * Math.PI) / rings;
    const [x, y, z] = curve(t);
    const [a, b, c] = curve(t + 0.001);
    const yaw = Math.atan2(b - y, a - x);
    const pitch = Math.atan2(c - z, Math.hypot(a - x, b - y));
    for (let j = 0; j < 66; j++) {
      const v = (j * Math.PI) / 33 + t * 2;
      const u = 0.61 * Math.cos(v),
        w = 0.61 * Math.sin(v);
      points.push({
        x: x - u * Math.sin(yaw) - w * Math.sin(pitch) * Math.cos(yaw),
        y: y + u * Math.cos(yaw) - w * Math.sin(pitch) * Math.sin(yaw),
        z: z + w * Math.cos(pitch),
        light: 0.52 + 0.42 * Math.cos(v + 2 * t),
      });
    }
  }
  return points;
}
export default function SceneBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const rotation = useRef({ angle: 0, rx: 0, ry: 0 });
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const points = sculpture(el.clientWidth < 540 ? 340 : 560);
    const colors = Array.from({ length: 32 }, (_, i) => {
      const hue = theme === "terminal" ? 155 : 220;
      return (
        "hsl(" +
        hue +
        " 100% " +
        (theme === "paper" ? 26 + i : 40 + i * 1.9) +
        "% / " +
        (0.17 + i * 0.026) +
        ")"
      );
    });
    let angle = rotation.current.angle,
      targetX = rotation.current.rx,
      targetY = rotation.current.ry,
      rx = targetX,
      ry = targetY,
      frame = 0,
      last = 0,
      visible = true;
    function draw(time: number) {
      if (!visible) return;
      if (!paused && !motion.matches) frame = requestAnimationFrame(draw);
      if (time && time - last < 32) return;
      angle += Math.min(50, time - last) * 0.00016;
      last = time;
      rx += (targetX - rx) * 0.08;
      ry += (targetY - ry) * 0.08;
      const size = el.width;
      ctx.clearRect(0, 0, size, size);
      const cos = Math.cos(angle + 0.48 + rx),
        sin = Math.sin(angle + 0.48 + rx);
      const tilt = 0.52 + Math.sin(angle * 1.8) * 0.27 + ry;
      const ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const groups = colors.map(() => new Path2D());
      for (const p of points) {
        const x = p.x * cos - p.y * sin,
          y = p.x * sin + p.y * cos;
        const depth = y * st + p.z * ct;
        const scale = size / (8 - depth * 0.37);
        const brightness = Math.max(
          0,
          Math.min(31, Math.floor(7 + p.light * 16 + depth * 4)),
        );
        const pixel = ((1.1 + brightness * 0.047) * size) / 700;
        groups[brightness]!.rect(
          size * 0.5 + x * scale,
          size * 0.5 + (y * ct - p.z * st) * scale,
          pixel,
          pixel,
        );
      }
      groups.forEach((path, i) => {
        ctx.fillStyle = colors[i]!;
        ctx.fill(path);
      });
    }
    function refresh() {
      cancelAnimationFrame(frame);
      el.width = el.height = Math.min(
        1400,
        Math.round(el.clientWidth * Math.min(devicePixelRatio, 2)),
      );
      last = 0;
      draw(0);
    }
    function move(e: PointerEvent) {
      const box = el.getBoundingClientRect();
      targetX = (e.clientX - box.left) / box.width - 0.5;
      targetY = (e.clientY - box.top) / box.height - 0.5;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      refresh();
    });
    observer.observe(el);
    window.addEventListener("resize", refresh);
    el.addEventListener("pointermove", move);
    motion.addEventListener("change", refresh);
    return () => {
      rotation.current = { angle, rx, ry };
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", refresh);
      el.removeEventListener("pointermove", move);
      motion.removeEventListener("change", refresh);
    };
  }, [theme, paused]);
  return (
    <div className="art">
      <canvas ref={ref} aria-hidden="true" />
      <button
        className="pause"
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}

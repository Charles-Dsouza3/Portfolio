"use client";
import { connectRotation } from "./rotation";
import { useEffect, useRef } from "react";
import { watchCanvasPalette } from "./canvasPalette";

// Interpolate the theme's three hex stops once per switch, outside the render loop.
function particleColors(style: CSSStyleDeclaration) {
  const rgb = (stop: string) => {
    const value = parseInt(style.getPropertyValue("--particle-" + stop).trim().slice(1), 16);
    return [value >> 16, (value >> 8) & 255, value & 255];
  };
  const deep = rgb("deep"), mid = rgb("mid"), light = rgb("light");
  return Array.from({ length: 32 }, (_, i) => {
    const from = i < 16 ? deep : mid;
    const to = i < 16 ? mid : light;
    const t = i < 16 ? i / 16 : (i - 16) / 15;
    const channels = from.map((c, k) => Math.round(c + (to[k]! - c) * t));
    return `rgba(${channels.join(",")},${.24 + .024 * i})`;
  });
}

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
export default function Particles({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0);
  const view = useRef({ pitch: 0, yaw: 0 });
  const stopped = useRef(paused);

  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;

    const points = sculpture(el.clientWidth < 540 ? 340 : 560);
    let colors: string[] = [];
    const stopPalette = watchCanvasPalette(el, style => {
      colors = particleColors(style);
      el.dispatchEvent(new Event("playbackchange"));
    });
    const disconnect = connectRotation(
      el,
      stopped,
      (size) => {
        el.width = el.height = Math.min(1400, size);
      },
      ({ pitch, yaw }, delta) => {
        angle.current += delta * 0.00016;
        const size = el.width;
        ctx.clearRect(0, 0, size, size);
        const cos = Math.cos(angle.current + 0.48),
          sin = Math.sin(angle.current + 0.48);
        const tilt = 0.52 + Math.sin(angle.current * 1.8) * 0.27 + pitch;
        const ct = Math.cos(tilt),
          st = Math.sin(tilt);
        const cy = Math.cos(yaw),
          sy = Math.sin(yaw);
        const groups = colors.map(() => new Path2D());
        for (const p of points) {
          const x = p.x * cos - p.y * sin,
            y = p.x * sin + p.y * cos;
          const z = y * st + p.z * ct;
          const depth = z * cy - x * sy;
          const scale = size / (8 - depth * 0.37);
          const brightness = Math.max(
            0,
            Math.min(31, Math.floor(7 + p.light * 16 + depth * 4)),
          );
          const pixel = ((1.1 + brightness * 0.047) * size) / 700;
          groups[brightness]!.rect(
            size * 0.5 + (x * cy + z * sy) * scale,
            size * 0.5 + (y * ct - p.z * st) * scale,
            pixel,
            pixel,
          );
        }
        groups.forEach((path, i) => {
          ctx.fillStyle = colors[i]!;
          ctx.fill(path);
        });
      },
      view.current,
    );
    return () => {
      stopPalette();
      disconnect();
    };
  }, []);
  useEffect(() => {
    stopped.current = paused;
    ref.current?.dispatchEvent(new Event("playbackchange"));
  }, [paused]);
  return (
    <canvas
      ref={ref}
      role="img"
      tabIndex={0}
      aria-label="Particle sculpture. Drag or use arrow keys to rotate the view."
    />
  );
}

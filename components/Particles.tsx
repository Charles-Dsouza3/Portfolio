"use client";
import { connectRotation } from "./rotation";
import { useEffect, useRef } from "react";
import { watchCanvasPalette } from "./canvasPalette";

// Each palette entry can be copied straight into a canvas pixel.
function particleColors(style: CSSStyleDeclaration) {
  const rgb = (stop: string) => {
    const value = parseInt(style.getPropertyValue("--particle-" + stop).trim().slice(1), 16);
    return [value >> 16, (value >> 8) & 255, value & 255];
  };
  const deep = rgb("deep"), mid = rgb("mid"), light = rgb("light");
  const bytes = new Uint8ClampedArray(32 * 4);
  for (let i = 0; i < 32; i++) {
    const from = i < 16 ? deep : mid;
    const to = i < 16 ? mid : light;
    const t = i < 16 ? i / 16 : (i - 16) / 15;
    from.forEach((c,k) => { bytes[i*4+k] = c + (to[k]! - c) * t; });
    bytes[i*4+3] = 255 * (.24 + .024 * i);
  }
  return new Uint32Array(bytes.buffer);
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
    let colors: Uint32Array;
    let image: ImageData;
    let pixels: Uint32Array;
    const stopPalette = watchCanvasPalette(el, style => {
      colors = particleColors(style);
      el.dispatchEvent(new Event("playbackchange"));
    });
    const disconnect = connectRotation(
      el,
      stopped,
      (size) => {
        const side = Math.min(1080, Math.max(640, size));
        if (image && image.width === side) return;
        el.width = el.height = side;
        image = ctx.createImageData(side, side);
        pixels = new Uint32Array(image.data.buffer);
      },
      ({ pitch, yaw }, delta) => {
        angle.current += delta * 0.00016;
        const size = el.width;
        pixels.fill(0);
        const cos = Math.cos(angle.current + 0.48),
          sin = Math.sin(angle.current + 0.48);
        const tilt = 0.52 + Math.sin(angle.current * 1.8) * 0.27 + pitch;
        const ct = Math.cos(tilt),
          st = Math.sin(tilt);
        const cy = Math.cos(yaw),
          sy = Math.sin(yaw);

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
          // Rasterize into one reusable buffer. Keep brighter particles
          // in front without sorting paths or allocating per-frame objects.
          const px = Math.round(size * .5 + (x * cy + z * sy) * scale);
          const py = Math.round(size * .5 + (y * ct - p.z * st) * scale);
          const side = Math.round((1.1 + brightness * .047) * size / 700);
          const color = colors[brightness]!;
          for (let row = 0; row < side; row++) {
            const start = (py + row) * size + px;
            for (let i = start; i < start + side; i++) {
              if (pixels[i]! < color) pixels[i] = color;
            }
          }
        }
        ctx.putImageData(image, 0, 0);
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

"use client";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const tau = Math.PI * 2;
function layer(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  return canvas.getContext("2d")!;
}

function buildScene(theme: string | undefined) {
  let seed = 72;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const hue = theme === "terminal" ? 166 : 211;
  const color = (light: number, alpha = 1) =>
    "hsla(" + hue + ",85%," + light + "%," + alpha + ")";
  const stars = layer(1000);
  for (let i = 0; i < 1700; i++) {
    const x = random() * 1000,
      y = random() * 1000;
    const fade = Math.max(0, 1 - Math.hypot(x - 500, y - 500) / 500);
    const size = random() ** 5 * 2 + 0.6;
    stars.fillStyle = color(theme === "paper" ? 25 : 93, fade * random() * 1.6);
    stars.fillRect(x, y, size, size);
  }
  // Turbulent bands tile horizontally so the atmosphere can turn continuously.
  const clouds = layer(768);
  const palette = Array.from({ length: 101 }, (_, i) => color(i));
  const noise = Array.from({ length: 768 }, () => random());
  for (let x = 0; x < 768; x++) {
    const longitude = (x * tau) / 768;
    for (let y = 0; y < 768; y++) {
      const drift =
        Math.sin(longitude * 4 + y * 0.023) * 6 +
        Math.sin(longitude * 9 - y * 0.045) * 2 +
        Math.sin(longitude * 17 + y * 0.08);
      const latitude = y + drift;
      const band =
        Math.sin(latitude * 0.064) +
        0.45 * Math.sin(latitude * 0.19) +
        0.23 * Math.cos(latitude * 0.51);
      const grain = noise[(Math.floor(latitude) + 768) % 768]! + random();
      clouds.fillStyle = palette[Math.round(52 + band * 11 + grain * 10)]!;
      clouds.fillRect(x, y, 1, 1);
    }
  }
  const ring = layer(1600);
  ring.translate(800, 800);
  for (let r = 513; r < 775; r++) {
    if ((r > 575 && r < 589) || (r > 680 && r < 688) || (r > 733 && r < 756))
      continue;
    ring.strokeStyle = color(
      55 + random() * 43,
      (r < 575 ? 0.25 : r < 680 ? 0.85 : 0.5) * random(),
    );
    ring.lineWidth = 1.6;
    ring.beginPath();
    ring.arc(0, 0, r, 0, tau);
    ring.stroke();
  }
  for (let i = 0; i < 112; i++) {
    const start = (i * tau) / 112;
    ring.strokeStyle = color(62 + random() * 30, 0.9);
    ring.lineWidth = 9;
    ring.beginPath();
    ring.arc(0, 0, 747, start, start + 0.051);
    ring.stroke();
    if (i % 7 === 0) {
      ring.strokeStyle = "white";
      ring.lineWidth = 15;
      ring.beginPath();
      ring.arc(0, 0, 747, start, start + 0.018);
      ring.stroke();
    }
  }
  return { stars, clouds, ring, color };
}

export default function SceneBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const rotation = useRef(0);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const { stars, clouds, ring, color } = buildScene(theme);
    let targetX = 0,
      targetY = 0,
      x = 0,
      y = 0,
      frame = 0,
      last = 0,
      visible = true;
    function render() {
      const t = rotation.current;
      ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 1000, 0, 0);
      ctx.clearRect(0, 0, 1000, 1000);
      ctx.drawImage(stars.canvas, 0, 0);
      ctx.translate(500 + x * 28, 500 + y * 20);
      ctx.rotate(-0.43 + 0.12 * Math.sin(t) + x * 0.24);
      const pitch = 0.29 + 0.08 * Math.sin(t * 0.8) + y * 0.2;
      const glow = ctx.createRadialGradient(0, 0, 222, 0, 0, 404);
      glow.addColorStop(0, color(65, 0.65));
      glow.addColorStop(0.3, color(55, 0.16));
      glow.addColorStop(1, color(55, 0));
      ctx.fillStyle = glow;
      ctx.fillRect(-405, -405, 810, 810);
      function orbit(front: boolean) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(-500, front ? 0 : -500, 1000, 500);
        ctx.clip();
        ctx.scale(1, pitch);
        ctx.rotate(t);
        ctx.drawImage(ring.canvas, -500, -500, 1000, 1000);
        ctx.restore();
      }
      orbit(false);
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, 242, 0, tau);
      ctx.clip();
      const scroll = (t * 104) % 768;
      ctx.drawImage(clouds.canvas, -242 - scroll, -242, 768, 484);
      ctx.drawImage(clouds.canvas, 526 - scroll, -242, 768, 484);
      const shade = ctx.createRadialGradient(-105, -179, 0, -170, -234, 516);
      shade.addColorStop(0, color(97, 0.73));
      shade.addColorStop(0.26, color(60, 0.15));
      shade.addColorStop(0.48, "#08142ac9");
      shade.addColorStop(0.68, "#020611fa");
      shade.addColorStop(1, "#040813");
      ctx.fillStyle = shade;
      ctx.fillRect(-242, -242, 484, 484);
      const rim = ctx.createRadialGradient(0, 0, 208, 0, 0, 242);
      rim.addColorStop(0, color(77, 0));
      rim.addColorStop(0.89, color(70, 0.21));
      rim.addColorStop(1, color(90, 0.94));
      ctx.fillStyle = rim;
      ctx.fillRect(-242, -242, 484, 484);
      ctx.restore();
      orbit(true);
    }
    function tick(time: number) {
      if (!visible || motion.matches) return;
      frame = requestAnimationFrame(tick);
      if (pausedRef.current || time - last < 33) return;
      rotation.current += Math.min(time - last, 60) * 0.00024;
      last = time;
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      render();
    }
    function refresh() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      canvas.width = canvas.height = Math.min(
        1500,
        Math.round(canvas.clientWidth * devicePixelRatio),
      );
      render();
      frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      const box = canvas.getBoundingClientRect();
      targetX = (e.clientX - box.left) / box.width - 0.5;
      targetY = (e.clientY - box.top) / box.height - 0.5;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    window.addEventListener("resize", refresh);
    canvas.addEventListener("pointermove", move);

    motion.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", refresh);
      canvas.removeEventListener("pointermove", move);
      motion.removeEventListener("change", refresh);
    };
  }, [theme]);
  return (
    <div className="art">
      <canvas ref={ref} aria-hidden="true" />
      <button
        className="pause"
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={() => {
          pausedRef.current = !paused;
          setPaused(!paused);
        }}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}

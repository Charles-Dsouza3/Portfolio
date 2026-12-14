"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";

import { ConvexGeometry } from "three/examples/jsm/geometries/ConvexGeometry.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];
// A softbox, a long horizon and narrow light strips reflect in the curved visor.
function studioLight() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  const sky = ctx.createLinearGradient(0, 0, 0, 1024);
  for (const [offset, value] of [
    [0, "#040607"],
    [0.26, "#343b45"],
    [0.41, "#a5b5ca"],
    [0.498, "#fffaf0"],
    [0.505, "#15141a"],
    [0.59, "#080811"],
    [0.85, "#575e63"],
    [1, "#0a0b0c"],
  ] as const)
    sky.addColorStop(offset, value);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = i % 3 === 0 ? "#ffffff" : "#090c12";
    ctx.fillRect(i * 120, 265 + Math.sin(i) * 80, i % 3 === 0 ? 11 : 45, 240);
  }
  const texture = new T.CanvasTexture(canvas);
  texture.mapping = T.EquirectangularReflectionMapping;
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
function surfaceWear() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  const pixels = ctx.createImageData(1024, 1024);
  let seed = 91;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < pixels.data.length; i += 4) {
    const value = 160 + random() * 75;
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
    pixels.data[i + 3] = 255;
  }
  ctx.putImageData(pixels, 0, 0);
  for (let i = 0; i < 1700; i++) {
    const x = random() * 1024,
      y = random() * 1024;
    ctx.strokeStyle = i % 2 ? "#ffffff80" : "#24252160";
    ctx.lineWidth = random() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + random() * 38, y + random() * 28 - 14);
    ctx.stroke();
  }
  const texture = new T.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}
function makeHelmet(wear: T.Texture) {
  const group = new T.Group();
  const paint = (color: number, metalness = 0.55, roughness = 0.42) =>
    new T.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      map: wear,
      roughnessMap: wear,
      bumpMap: wear,
      bumpScale: 0.003,
    });
  const olive = paint(0x687746),
    edge = paint(0x748253),
    shadow = paint(0x455333),
    seal = paint(0x111619, 0.35),
    steel = paint(0x30383e);
  const glass = new T.MeshStandardMaterial({
    color: 0xff9c14,
    metalness: 0.92,
    roughness: 0.085,
    envMapIntensity: 1.55,
  });
  const lamp = new T.MeshBasicMaterial({ color: 0xbfeaff });
  function part(
    geometry: T.BufferGeometry,
    material: T.Material,
    position: Point = [0, 0, 0],
  ) {
    const mesh = new T.Mesh(geometry, material);
    mesh.position.set(...position);
    group.add(mesh);
    return mesh;
  }
  function box(mat: T.Material, pos: Point, size: Point, r = 0.04) {
    return part(new RoundedBoxGeometry(...size, 2, r), mat, pos);
  }
  const bevel: T.Vector3[] = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        if (x || y || z)
          bevel.push(new T.Vector3(x, y, z).normalize().multiplyScalar(0.024));
      }
  function hull(mat: T.Material, pts: Point[], side = 1) {
    // Round plate edges, then project the weathering texture onto each facet.
    const vertices: T.Vector3[] = [];
    for (const [x, y, z] of pts) {
      for (const offset of bevel) {
        vertices.push(new T.Vector3(x * side, y, z).add(offset));
      }
    }
    const geometry = new ConvexGeometry(vertices);
    const pos = geometry.getAttribute("position");
    const normal = geometry.getAttribute("normal");
    const uv = [];
    for (let i = 0; i < pos.count; i++) {
      const nx = Math.abs(normal.getX(i)),
        ny = Math.abs(normal.getY(i)),
        nz = Math.abs(normal.getZ(i));
      uv.push(
        nx > nz && nx > ny ? pos.getZ(i) : pos.getX(i),
        ny > nx && ny > nz ? pos.getZ(i) : pos.getY(i),
      );
    }
    geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    return part(geometry, mat);
  }
  function symmetric(mat: T.Material, pts: Point[]) {
    hull(mat, [...pts, ...pts.map(([x, y, z]): Point => [-x, y, z])]);
  }
  // Undershell and curved gold faceplate.
  part(new T.SphereGeometry(1, 64, 40), olive, [0, 0.47, -0.14]).scale.set(
    0.978,
    0.742,
    1.038,
  );
  box(seal, [0, 0.02, -0.09], [1.85, 1.87, 1.95], 0.62);
  part(
    new T.SphereGeometry(1, 96, 64, 0.49, Math.PI - 0.98),
    glass,
    [0, 0.04, 0.36],
  ).scale.set(1.015, 0.79, 0.93);
  symmetric(olive, [
    [0.32, 1.17, -0.48],
    [0.48, 1.14, 0.44],
    [0.9, 0.76, 0.67],
    [1, 0.36, 0.12],
    [0.96, 0.28, -0.82],
    [0.66, 0.71, -1.07],
    [0.48, 0.96, -0.88],
    [0.72, 0.49, 1.06],
  ]);
  symmetric(seal, [
    [0.32, 0.54, 1.34],
    [0.81, 0.48, 1.06],
    [0.97, 0.26, 0.48],
    [0.83, 0.64, 0.57],
    [0.45, 0.69, 1.11],
  ]);
  symmetric(olive, [
    [0.29, 0.59, 1.42],
    [0.37, 0.75, 1.35],
    [0.86, 0.64, 0.99],
    [1.02, 0.36, 0.39],
    [0.98, 0.3, 0.41],
    [0.49, 1.09, 0.38],
    [0.25, 1.12, 0.51],
  ]);
  symmetric(shadow, [
    [0.31, -1.04, 1.16],
    [0.5, -0.92, 0.27],
    [0.89, -0.61, -0.79],
    [0.78, -0.32, -1],
    [0.55, -0.99, -0.6],
  ]);
  symmetric(olive, [
    [0.24, -1.09, 1.34],
    [0.32, -0.65, 1.45],
    [0.26, -0.46, 1.36],
    [0.59, -0.53, 0.98],
    [0.43, -1, 0.93],
  ]);
  symmetric(steel, [
    [0.32, -0.51, 1.39],
    [0.19, -0.25, 1.26],
    [0.17, -0.24, 1.13],
    [0.45, -0.52, 1.09],
  ]);
  for (let i = 0; i < 3; i++)
    box(
      seal,
      [0, -0.31 - i * 0.067, 1.312 + i * 0.037],
      [0.28 + i * 0.055, 0.025, 0.024],
      0.01,
    );
  box(shadow, [0, -0.8, -0.91], [1.28, 0.32, 0.42]);
  box(olive, [0, 0.06, -1], [1.46, 1.12, 0.4], 0.15);
  box(seal, [0, 0.12, -1.2], [0.94, 0.48, 0.07]);
  for (let i = 0; i < 5; i++)
    box(steel, [0, -0.04 + i * 0.083, -1.25], [0.86, 0.042, 0.06]);
  for (const s of [-1, 1]) {
    hull(
      edge,
      [
        [0.33, 0.74, 1.36],
        [0.49, 0.84, 1.23],
        [0.44, 1.15, 0.42],
        [0.6, 1.1, -0.47],
        [0.77, 0.88, -0.55],
        [0.83, 0.68, 1.01],
        [0.72, 0.6, 1.08],
      ],
      s,
    );
    hull(
      seal,
      [
        [0.81, 0.47, 0.94],
        [1.01, 0.36, 0.38],
        [0.98, -0.44, 0.04],
        [0.63, -0.49, 1.02],
        [0.78, -0.1, 0.99],
        [0.84, 0.04, 1],
      ],
      s,
    );
    hull(
      olive,
      [
        [0.95, 0.34, 0.56],
        [1.08, 0.36, 0.09],
        [1.04, 0.32, -0.78],
        [0.77, 0.18, -1.15],
        [0.8, -0.62, -0.95],
        [1.05, -0.45, -0.14],
        [0.94, -0.36, 0.49],
      ],
      s,
    );
    hull(
      olive,
      [
        [0.28, -0.5, 1.39],
        [0.39, -0.92, 1.27],
        [0.76, -0.91, 0.79],
        [1.02, -0.55, 0.22],
        [0.93, -0.19, 0.51],
        [0.78, -0.24, 0.91],
        [0.56, -0.38, 1.17],
        [0.38, -0.44, 1.27],
      ],
      s,
    );
    hull(
      shadow,
      [
        [0.95, -0.23, 0.25],
        [1.04, -0.41, -0.19],
        [0.98, -0.66, -0.68],
        [0.7, -0.94, -0.48],
        [0.78, -0.88, 0.42],
        [0.82, -0.6, 0.51],
      ],
      s,
    );
    // Inlaid visor seams follow the ellipsoid.
    const seam = (coords: [number, number][]) => {
      const path = new T.CurvePath<T.Vector3>();
      const points = coords.map(
        ([x, y]) =>
          new T.Vector3(
            s * x,
            y,
            0.36 +
              0.93 *
                Math.sqrt(1 - (x / 1.015) ** 2 - ((y - 0.04) / 0.79) ** 2) +
              0.006,
          ),
      );
      for (let i = 1; i < points.length; i++)
        path.add(new T.LineCurve3(points[i - 1]!, points[i]!));
      part(new T.TubeGeometry(path, 64, 0.008, 6, false), seal);
    };
    seam([
      [0.78, 0.39],
      [0.69, 0.3],
      [0.58, 0.24],
      [0.47, 0.24],
      [0.35, 0.24],
      [0.27, 0.33],
      [0.17, 0.33],
      [0.08, 0.33],
      [0, 0.33],
    ]);
    seam([
      [0, -0.14],
      [0.11, -0.14],
      [0.23, -0.14],
      [0.32, -0.21],
      [0.43, -0.21],
      [0.56, -0.17],
      [0.63, -0.1],
      [0.63, 0.04],
      [0.56, 0.12],
      [0.43, 0.12],
      [0.35, 0.24],
    ]);
    box(
      shadow,
      [s * 0.47, 0.913, 0.94],
      [0.074, 0.065, 0.73],
      0.02,
    ).rotation.x = 0.47;
    box(steel, [s * 0.206, -0.9, 1.421], [0.049, 0.052, 0.022], 0.015);
    // Overlapping ear plates close the visor opening behind the black gasket.
    hull(
      steel,
      [
        [0.85, 0.38, 0.84],
        [0.96, 0.34, 0.67],
        [1.055, 0.26, 0.35],
        [1.06, -0.31, 0.28],
        [0.94, -0.38, 0.61],
        [0.815, -0.28, 0.94],
        [0.73, 0.19, 0.63],
      ],
      s,
    );
    hull(
      olive,
      [
        [0.99, 0.29, 0.59],
        [1.085, 0.31, 0.26],
        [1.09, 0.29, -0.12],
        [1.075, -0.29, -0.04],
        [1.035, -0.355, 0.32],
        [0.96, -0.28, 0.6],
        [0.86, 0.02, 0.23],
      ],
      s,
    );
    hull(
      edge,
      [
        [0.99, 0.34, 0.61],
        [1.08, 0.385, 0.22],
        [1.045, 0.38, -0.48],
        [1.016, 0.355, -0.74],
        [1.06, 0.315, -0.42],
        [1.09, 0.316, 0.25],
        [0.97, 0.285, 0.57],
      ],
      s,
    );
    hull(
      olive,
      [
        [0.99, -0.44, 0.42],
        [1.07, -0.35, 0.14],
        [1.04, -0.36, -0.59],
        [0.99, -0.52, -0.79],
        [0.81, -0.86, -0.42],
        [0.9, -0.79, 0.09],
        [0.81, -0.74, 0.35],
      ],
      s,
    );
    const temple = box(seal, [1.058 * s, 0.025, -0.38], [0.085, 0.32, 0.32]);
    temple.rotation.x = 0.15;
    for (let i = 0; i < 4; i++)
      box(steel, [1.106 * s, -0.07 + i * 0.064, -0.38], [0.023, 0.028, 0.23]);
    box(
      shadow,
      [0.713 * s, -0.65, 1.014],
      [0.51, 0.31, 0.15],
      0.07,
    ).rotation.y = s * 0.73;
    const cheek = box(
      seal,
      [0.73 * s, -0.65, 1.035],
      [0.42, 0.23, 0.13],
      0.065,
    );
    cheek.rotation.y = s * 0.73;
    for (let i = -3; i <= 3; i++)
      box(
        steel,
        [(0.776 + i * 0.035) * s, -0.65, 1.09 - i * 0.031],
        [0.025, 0.153, 0.026],
        0.01,
      ).rotation.y = s * 0.73;
    box(seal, [0.972 * s, -0.41, 0.51], [0.145, 0.48, 0.21], 0.06).rotation.x =
      0.34;
    for (const y of [-0.32, -0.49]) {
      const socket = part(
        new T.CylinderGeometry(0.068, 0.072, 0.047, 32),
        steel,
        [1.037 * s, y, 0.51 + (y + 0.41) * 0.35],
      );
      socket.rotation.z = Math.PI / 2;
      const lens = part(new T.CylinderGeometry(0.039, 0.039, 0.045, 32), lamp, [
        1.047 * s,
        y,
        0.51 + (y + 0.41) * 0.35,
      ]);
      lens.rotation.z = Math.PI / 2;
    }
    box(olive, [0.64 * s, -0.72, -0.84], [0.47, 0.37, 0.48], 0.09);
    box(shadow, [0.56 * s, 0.12, -1.17], [0.18, 0.74, 0.15]);
  }
  return group;
}
export default function Helmet({ paused }: { paused: boolean }) {
  const [fallback, setFallback] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const stopped = useRef(paused);
  useEffect(() => {
    stopped.current = paused;
  }, [paused]);
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl) {
      setFallback(true);
      return;
    }
    const renderer = new T.WebGLRenderer({
      canvas,
      context: gl,
      alpha: true,
      antialias: true,
    });
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0.18, 5.55);
    camera.lookAt(0, 0, 0);
    const studio = studioLight();
    const generator = new T.PMREMGenerator(renderer);
    const env = generator.fromEquirectangular(studio);
    scene.environment = env.texture;
    studio.dispose();
    generator.dispose();
    const wear = surfaceWear();
    const model = makeHelmet(wear);
    scene.add(model);
    scene.add(new T.HemisphereLight(0xe5eeff, 0x999079, 1.22));
    const fill = new T.DirectionalLight(0xffe6bd, 1.45);
    fill.position.set(4, 1, 3);
    scene.add(fill);
    const key = new T.DirectionalLight(0xfff0d4, 2.0);
    key.position.set(-3, 5, 4);
    const rim = new T.DirectionalLight(0x93cfff, 1.6);
    rim.position.set(2, 3, -4);
    scene.add(key, rim);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      last = 0,
      angle = -0.65,
      visible = false,
      pitch = 0,
      yaw = 0;
    function draw(time: number) {
      if (!visible) return;
      frame = requestAnimationFrame(draw);
      if (stopped.current || motion.matches || time - last < 15) return;
      angle += Math.min(60, time - last) * 0.00033;
      last = time;
      model.rotation.y += (angle + yaw - model.rotation.y) * 0.12;
      model.rotation.x += (pitch - model.rotation.x) * 0.12;
      renderer.render(scene, camera);
    }
    model.rotation.y = angle;
    function resize() {
      const size = Math.min(
        1400,
        Math.round(canvas.clientWidth * devicePixelRatio),
      );
      renderer.setSize(size, size, false);
      renderer.render(scene, camera);
    }
    function move(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      yaw = (e.clientX - rect.left) / rect.width - 0.5;
      pitch = ((e.clientY - rect.top) / rect.height - 0.5) * 0.65;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) {
        resize();
        frame = requestAnimationFrame(draw);
      }
    });
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", move);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", move);
      model.traverse((child) => {
        if (child instanceof T.Mesh) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
      wear.dispose();
      env.dispose();
      renderer.dispose();
    };
  }, []);
  if (fallback)
    return (
      <img
        src="/images/helmet.webp"
        alt="Master Chief helmet"
        className="helmet-fallback"
      />
    );
  return (
    <canvas ref={ref} role="img" aria-label="Rotating Master Chief helmet" />
  );
}

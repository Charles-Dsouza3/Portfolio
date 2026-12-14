"use client";
import { useEffect, useRef, useState } from "react";
import * as T from "three";
import StarFallback from "./StarFallback";

function buildPulsar() {
  const scene = new T.Scene();
  const orientation = new T.Group();
  scene.add(orientation);
  const axis = new T.Group();
  axis.rotation.z = -1.01;
  orientation.add(axis);
  const poles = new T.Group();
  poles.rotation.z = 0.24;
  axis.add(poles);

  // Object-space bands turn with the surface. The bright limb follows the camera.
  const star = new T.Mesh(
    new T.SphereGeometry(0.64, 80, 56),
    new T.ShaderMaterial({
      vertexShader: `
 varying vec3 point;
 varying vec3 viewNormal;
 void main(){
   point=position;
   viewNormal=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
      fragmentShader: `
 varying vec3 point;
 varying vec3 viewNormal;
 void main(){
   vec3 p=normalize(point);
   float rim=pow(1.-max(0.,normalize(viewNormal).z),2.);
   float waves=sin(p.y*36.+sin(p.z*19.)+cos(p.x*12.));
   float turbulence=sin(42.*p.x+16.*p.z+waves*2.)*sin(50.*p.z+waves);
   float plasma=.55+.12*waves+.13*turbulence+.18*p.y;
   vec3 color=mix(vec3(.065,.29,.91),vec3(.88,.99,1.),plasma);
   gl_FragColor=vec4(color+rim*1.6,1.);
 }`,
    }),
  );
  poles.add(star);
  const halo = new T.Mesh(
    new T.PlaneGeometry(8, 8),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;void main(){
 float r=length(v-.5)*2.;
 float glow=exp(-max(0.,r-.16)*12.);
 gl_FragColor=vec4(mix(vec3(.025,.045,.12),vec3(.53,.77,1.),glow),1.-smoothstep(.33,1.,r));}`,
    }),
  );
  scene.add(halo);
  const stars = [];
  for (let i = 0; i < 2300; i++) {
    const a = Math.random() * Math.PI * 2,
      r = Math.sqrt(Math.random()) * 4;
    stars.push(Math.cos(a) * r, Math.sin(a) * r, -Math.random() * 3);
  }
  const sky = new T.BufferGeometry();
  sky.setAttribute("position", new T.Float32BufferAttribute(stars, 3));
  const field = new T.Points(
    sky,
    new T.PointsMaterial({
      size: 0.014,
      color: 0xc4dfff,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
  );
  field.renderOrder = 1;
  scene.add(field);
  // Magnetic field lines follow r = L sin²(theta) around the tilted poles.
  const segments = [];
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI) / 16;
    const radius = 1.28 + (i % 4) * 0.31;
    const points = [];
    for (let j = 0; j <= 72; j++) {
      const t = (j * Math.PI) / 72,
        r = radius * Math.sin(t) ** 2;
      points.push(
        new T.Vector3(
          r * Math.sin(t) * Math.cos(a),
          r * Math.cos(t),
          r * Math.sin(t) * Math.sin(a),
        ),
      );
    }
    for (let j = 1; j < points.length; j++)
      segments.push(points[j - 1]!, points[j]!);
  }
  const loops = new T.LineSegments(
    new T.BufferGeometry().setFromPoints(segments),
    new T.LineBasicMaterial({
      color: 0x72b7ff,
      transparent: true,
      opacity: 0.17,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  loops.renderOrder = 2;
  poles.add(loops);
  for (const sign of [-1, 1]) {
    for (const width of [0.018, 0.045, 0.11, 0.22]) {
      const jet = new T.Mesh(
        new T.CylinderGeometry(width, 0.011, 3.45, 24),
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          uniforms: { strength: { value: 0.018 / width } },
          vertexShader: `varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `varying float y;uniform float strength;void main(){gl_FragColor=vec4(.55,.78,1.,strength*(1.-smoothstep(.5,1.,y)));}`,
        }),
      );
      jet.rotation.z = sign < 0 ? Math.PI : 0;
      jet.position.y = sign * 2.28;
      jet.renderOrder = 3;
      poles.add(jet);
    }
  }
  return { scene, axis, orientation, field };
}

export default function NeutronStar({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const stopped = useRef(paused);
  useEffect(() => {
    stopped.current = paused;
  }, [paused]);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
    });
    if (!context) {
      setFallback(true);
      return;
    }
    const renderer = new T.WebGLRenderer({
      canvas,
      context,
      alpha: true,
      antialias: true,
    });
    const { scene, axis, orientation, field } = buildPulsar();
    const camera = new T.PerspectiveCamera(44, 1, 0.1, 40);
    camera.position.z = 10;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      last = 0;
    let pitch = 0,
      yaw = 0,
      hoverX = 0,
      hoverY = 0;
    let drag: { x: number; y: number; id: number } | null = null;
    function draw(time: number) {
      if (!visible) return;
      const spinning = !motion.matches && !stopped.current;
      const factor = motion.matches ? 1 : 0.13;
      const dx = pitch + hoverY - orientation.rotation.x;
      const dy = yaw + hoverX - orientation.rotation.y;
      orientation.rotation.x += dx * factor;
      orientation.rotation.y += dy * factor;
      field.rotation.y = orientation.rotation.y * 0.06;
      field.rotation.x = orientation.rotation.x * 0.06;
      if (spinning) axis.rotation.y += Math.min(45, time - last) * 0.008;
      last = time;
      renderer.render(scene, camera);
      if (spinning || Math.abs(dx) + Math.abs(dy) > 0.001)
        frame = requestAnimationFrame(draw);
      else frame = 0;
    }
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    function resize() {
      const size = Math.min(
        1500,
        Math.round(canvas.clientWidth * devicePixelRatio),
      );
      renderer.setSize(size, size, false);
      wake();
    }
    function down(e: PointerEvent) {
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
    }
    function move(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      if (drag && drag.id === e.pointerId) {
        yaw += ((e.clientX - drag.x) * 5) / rect.width;
        pitch += ((e.clientY - drag.y) * 5) / rect.height;
        drag.x = e.clientX;
        drag.y = e.clientY;
      } else if (!motion.matches && e.pointerType === "mouse") {
        hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
        hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.4;
      }
      wake();
    }
    function end() {
      drag = null;
    }
    function keyboard(e: KeyboardEvent) {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
        return;
      e.preventDefault();
      if (e.key === "ArrowLeft") yaw -= 0.2;
      if (e.key === "ArrowRight") yaw += 0.2;
      if (e.key === "ArrowUp") pitch -= 0.2;
      if (e.key === "ArrowDown") pitch += 0.2;
      wake();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible) resize();
    });
    observer.observe(canvas);
    const controller = new AbortController();
    const options = { signal: controller.signal };
    window.addEventListener("resize", resize, options);
    motion.addEventListener("change", wake, options);
    canvas.addEventListener("pointerdown", down, options);
    canvas.addEventListener("pointermove", move, options);
    canvas.addEventListener("lostpointercapture", end, options);
    canvas.addEventListener("keydown", keyboard, options);
    canvas.addEventListener("playbackchange", wake, options);
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse((child) => {
        if (
          child instanceof T.Mesh ||
          child instanceof T.Points ||
          child instanceof T.LineSegments
        ) {
          child.geometry.dispose();
          child.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);
  useEffect(() => {
    ref.current?.dispatchEvent(new Event("playbackchange"));
  }, [paused]);
  if (fallback) return <StarFallback paused={paused} />;
  return (
    <canvas
      ref={ref}
      role="img"
      tabIndex={0}
      style={{ touchAction: "none", cursor: "grab" }}
      aria-label="Rotating neutron star. Drag or use arrow keys to rotate the view."
    />
  );
}

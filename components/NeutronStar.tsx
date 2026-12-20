"use client";
import { connectRotation } from "./rotation";
import { watchCanvasPalette } from "./canvasPalette";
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
  const haloColor = { value: new T.Color() };
  const beamColor = { value: new T.Color() };
  const halo = new T.Mesh(
    new T.PlaneGeometry(8, 8),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { haloColor, beamColor },
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;
 uniform vec3 haloColor;
 uniform vec3 beamColor;
 void main(){
 float r=length(v-.5)*2.;
 float glow=exp(-max(0.,r-.16)*12.);
 gl_FragColor=vec4(mix(haloColor,beamColor,glow),1.-smoothstep(.18,1.,r));}`,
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
  const beams: T.ShaderMaterial[] = [];
  for (const sign of [-1, 1]) {
    for (const width of [0.018, 0.045, 0.11, 0.22]) {
      const jet = new T.Mesh(
        new T.CylinderGeometry(width, 0.011, 3.45, 24),
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          uniforms: { strength: { value: 0.018 / width }, beamColor },
          vertexShader: `varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `varying float y;uniform float strength;uniform vec3 beamColor;
            void main(){gl_FragColor=vec4(beamColor,strength*(1.-smoothstep(.5,1.,y)));}`,
        }),
      );
      jet.rotation.z = sign < 0 ? Math.PI : 0;
      jet.position.y = sign * 2.28;
      jet.renderOrder = 3;
      beams.push(jet.material);
      poles.add(jet);
    }
  }
  function recolor(style: CSSStyleDeclaration) {
    const paper = style.colorScheme === "light";
    const accent = style.getPropertyValue("--accent").trim();
    // Custom shaders output display RGB directly. On a light sky, additive
    // blending would wash out the jets and the magnetic field lines.
    haloColor.value.set(style.getPropertyValue("--corona").trim()).convertLinearToSRGB();
    beamColor.value.set(accent).convertLinearToSRGB();
    field.material.color.set(accent);
    field.material.opacity = paper ? .5 : .75;
    loops.material.color.set(accent);
    for (const material of [loops.material, ...beams]) {
      material.blending = paper ? T.NormalBlending : T.AdditiveBlending;
    }
  }
  return { scene, axis, orientation, field, recolor };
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
    const { scene, axis, orientation, field, recolor } = buildPulsar();
    const stopPalette = watchCanvasPalette(canvas, style => {
      recolor(style);
      canvas.dispatchEvent(new Event("playbackchange"));
    });
    const camera = new T.PerspectiveCamera(44, 1, 0.1, 40);
    camera.position.z = 10;
    const disconnect = connectRotation(
      canvas,
      stopped,
      (size) => renderer.setSize(size, size, false),
      ({ pitch, yaw }, delta) => {
        orientation.rotation.set(pitch, yaw, 0);
        field.rotation.y = yaw * 0.06;
        field.rotation.x = pitch * 0.06;
        axis.rotation.y += delta * 0.008;
        renderer.render(scene, camera);
      },
    );
    return () => {
      stopPalette();
      disconnect();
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
      aria-label="Rotating neutron star. Drag or use arrow keys to rotate the view."
    />
  );
}

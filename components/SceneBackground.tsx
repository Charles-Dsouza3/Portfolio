"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Torus } from "@react-three/drei";
import * as THREE from "three";
import type { ThemeName } from "./ThemeProviderClient";
import { sceneColors } from "@/data/theme-colors";

const PARTICLE_COUNT = 600;

function ParticleField({ color }: { color: string }) {
  const ref = useRef<THREE.Points>(null);

  // Procedural, so no texture/model to await — this geometry is why the scene
  // chunk is real extra kilobytes rather than a prop that merely exists.
  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 4;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.025;
    ref.current.rotation.x += delta * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.035} sizeAttenuation transparent opacity={0.55} />
    </points>
  );
}

function DraftingShapes({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.04;
    group.current.rotation.z -= delta * 0.015;
  });

  return (
    <group ref={group} position={[0, 0, -3]}>
      <Icosahedron args={[2.4, 0]} position={[3.2, 1.4, 0]}>
        <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
      </Icosahedron>
      <Torus args={[1.6, 0.03, 8, 48]} position={[-3.6, -1.6, -2]} rotation={[1.1, 0.4, 0]}>
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </Torus>
    </group>
  );
}

export default function SceneBackground({
  theme,
  onReady,
}: {
  theme: ThemeName;
  onReady?: () => void;
}) {
  const colors = sceneColors[theme] ?? sceneColors.blueprint;

  useEffect(() => {
    // Fires once this component has actually mounted and its first frame is
    // queued — one of the real readiness signals LoadingScreen waits on,
    // not a timer standing in for one.
    onReady?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ParticleField color={colors.accent} />
        <DraftingShapes color={colors.accent} />
      </Canvas>
    </div>
  );
}

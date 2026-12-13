"use client";

import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Torus } from "@react-three/drei";
import * as THREE from "three";
import type { ThemeName } from "./ThemeProviderClient";
import { sceneColors } from "@/data/theme-colors";

const PARTICLES_DESKTOP = 600;
const PARTICLES_COMPACT = 280;

function ParticleField({ color, count }: { color: string; count: number }) {
  const ref = useRef<THREE.Points>(null);

  // Procedural, so no texture/model to await — this geometry is why the scene
  // chunk is real extra kilobytes rather than a prop that merely exists.
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 4;
    }
    return arr;
  }, [count]);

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

function DraftingShapes({ color, compact }: { color: string; compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.04;
    group.current.rotation.z -= delta * 0.015;
  });

  // On a narrow portrait screen the shapes sit mostly off to the sides, so on
  // compact screens the whole group is scaled in to stay visible.
  return (
    <group ref={group} position={[0, 0, -3]} scale={compact ? 0.6 : 1}>
      <Icosahedron args={[2.4, 0]} position={[3.2, 1.4, 0]}>
        <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
      </Icosahedron>
      <Torus args={[1.6, 0.03, 8, 48]} position={[-3.6, -1.6, -2]} rotation={[1.1, 0.4, 0]}>
        <meshBasicMaterial color={color} transparent opacity={0.3} />
      </Torus>
    </group>
  );
}

// If WebGL is unavailable or the GPU context can't be created (it happens on
// some phones and in low-memory situations), the Canvas throws while mounting.
// Without a boundary that error would take the whole page down. With it, the
// decorative scene simply doesn't render and the CSS grid behind it remains.
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    /* decorative only, nothing to report */
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SceneBackground({
  theme,
  onReady,
}: {
  theme: ThemeName;
  onReady?: () => void;
}) {
  const colors = sceneColors[theme] ?? sceneColors.blueprint;

  // This component is client-only (dynamic import with ssr:false), so reading
  // the window here is safe. Phones get fewer particles, a lower pixel ratio
  // and no antialiasing, which is the difference between smooth and janky.
  const compact = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches,
    []
  );

  useEffect(() => {
    // Fires once this component has actually mounted and its first frame is
    // queued — one of the real readiness signals LoadingScreen waits on,
    // not a timer standing in for one.
    onReady?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none" aria-hidden="true">
      <SceneBoundary>
        <Canvas
          dpr={compact ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 6], fov: 55 }}
          gl={{
            antialias: !compact,
            alpha: true,
            powerPreference: compact ? "low-power" : "high-performance",
          }}
        >
          <ParticleField color={colors.accent} count={compact ? PARTICLES_COMPACT : PARTICLES_DESKTOP} />
          <DraftingShapes color={colors.accent} compact={compact} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}

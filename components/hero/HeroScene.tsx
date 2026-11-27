"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function DrawOnce() {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [invalidate]);
  return null;
}

function createDot() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  if (!ctx) return texture;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(160,255,220,0.9)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  texture.needsUpdate = true;
  return texture;
}

/** Falling green dots — denser / faster so motion reads over the plate */
function OverlayRain({ count, lite }: { count: number; lite: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const speeds = useRef<Float32Array | null>(null);
  const drifts = useRef<Float32Array | null>(null);
  const dot = useMemo(() => createDot(), []);
  const geo = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const vel = new Float32Array(count);
    const drift = new Float32Array(count);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.15) * 11;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 5;
      vel[i] = 0.35 + Math.random() * 0.85;
      drift[i] = (Math.random() - 0.5) * 0.12;
      const b = 0.55 + Math.random() * 0.45;
      col[i * 3] = 0.25 * b;
      col[i * 3 + 1] = 1.0 * b;
      col[i * 3 + 2] = 0.7 * b;
    }
    speeds.current = vel;
    drifts.current = drift;
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geometry;
  }, [count]);

  useEffect(
    () => () => {
      geo.dispose();
      dot.dispose();
    },
    [geo, dot],
  );

  useFrame((_, delta) => {
    if (lite || !ref.current || !speeds.current || !drifts.current) return;
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const d = Math.min(delta, 0.05);
    for (let i = 0; i < count; i += 1) {
      const x = i * 3;
      const y = x + 1;
      arr[y] -= speeds.current[i] * d;
      arr[x] += drifts.current[i] * d;
      if (arr[y] < -4.5) {
        arr[y] = 5.2 + Math.random() * 1.5;
        arr[x] = (Math.random() - 0.5) * 18;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial
        map={dot}
        size={lite ? 0.028 : 0.038}
        vertexColors
        transparent
        opacity={0.72}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene({ lite }: { lite: boolean }) {
  return (
    <>
      <OverlayRain count={lite ? 700 : 2200} lite={lite} />
      {lite ? <DrawOnce /> : null}
    </>
  );
}

export default function HeroScene() {
  const [lite, setLite] = useState(() =>
    window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const q = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)");
    const onChange = () => setLite(q.matches);
    q.addEventListener("change", onChange);
    return () => q.removeEventListener("change", onChange);
  }, []);

  return (
    <SceneBoundary>
      <Canvas
        className="h-full w-full"
        dpr={[1, 1.5]}
        frameloop={lite ? "demand" : "always"}
        camera={{ position: [0, 0, 6], fov: 40 }}
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <Scene lite={lite} />
      </Canvas>
    </SceneBoundary>
  );
}

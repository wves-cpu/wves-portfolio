'use client';

import React, { useRef, useEffect, useState, Component, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

interface OrbitalSculptureProps {
  activeIndex: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SculptureMesh({
  activeIndex,
  mouseRef,
  reducedMotion,
}: {
  activeIndex: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const glassRef = useRef<THREE.Mesh>(null);

  const smoothRotY = useRef(0);
  const smoothMouseX = useRef(0);
  const smoothMouseY = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const targetOrbitalY = activeIndex * ((Math.PI * 2) / 5);

    smoothRotY.current = THREE.MathUtils.lerp(
      smoothRotY.current,
      targetOrbitalY,
      dt * 2.8
    );
    smoothMouseX.current = THREE.MathUtils.lerp(
      smoothMouseX.current,
      mouseRef.current.x,
      dt * 2.4
    );
    smoothMouseY.current = THREE.MathUtils.lerp(
      smoothMouseY.current,
      mouseRef.current.y,
      dt * 2.4
    );

    if (groupRef.current) {
      const idleY = reducedMotion ? 0 : t * 0.09;
      const idleFloat = reducedMotion ? 0 : Math.sin(t * 0.55) * 0.06;
      groupRef.current.rotation.y =
        smoothRotY.current + idleY + smoothMouseX.current * 0.28;
      groupRef.current.rotation.x =
        0.18 + smoothMouseY.current * 0.16 + (reducedMotion ? 0 : Math.sin(t * 0.35) * 0.04);
      groupRef.current.position.y = idleFloat;
    }

    if (knotRef.current && !reducedMotion) {
      knotRef.current.rotation.z = t * 0.06;
    }
    if (ringARef.current && !reducedMotion) {
      ringARef.current.rotation.z = -t * 0.11;
    }
    if (ringBRef.current && !reducedMotion) {
      ringBRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.28) * 0.08;
      ringBRef.current.rotation.y = t * 0.08;
    }
    if (glassRef.current && !reducedMotion) {
      glassRef.current.rotation.y = -t * 0.07;
    }
  });

  return (
    <group ref={groupRef} scale={1.16}>
      {/* Core intertwined dark chrome sculptural torus knot */}
      <mesh ref={knotRef} castShadow receiveShadow>
        <torusKnotGeometry args={[0.94, 0.23, 180, 32, 2, 3]} />
        <meshPhysicalMaterial
          color="#353942"
          metalness={0.96}
          roughness={0.16}
          clearcoat={0.85}
          clearcoatRoughness={0.1}
          reflectivity={1}
          envMapIntensity={1.85}
        />
      </mesh>

      {/* Secondary precision brushed-silver inner ring */}
      <mesh ref={ringARef} rotation={[Math.PI * 0.48, 0.28, 0]}>
        <torusGeometry args={[1.76, 0.036, 24, 128]} />
        <meshStandardMaterial
          color="#e2e5ea"
          metalness={0.96}
          roughness={0.22}
          envMapIntensity={1.7}
        />
      </mesh>

      {/* Outer matte-graphite tilted architectural ring */}
      <mesh ref={ringBRef} rotation={[Math.PI * 0.36, -0.45, 0.22]}>
        <torusGeometry args={[2.16, 0.02, 20, 128]} />
        <meshStandardMaterial
          color="#646a75"
          metalness={0.88}
          roughness={0.36}
          envMapIntensity={1.35}
        />
      </mesh>

      {/* Smoked-glass inner core lens for subtle light refraction */}
      <mesh ref={glassRef}>
        <octahedronGeometry args={[0.62, 2]} />
        <meshPhysicalMaterial
          color="#17191e"
          metalness={0.1}
          roughness={0.08}
          transmission={0.72}
          thickness={1.4}
          ior={1.52}
          transparent
          opacity={0.75}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

function SculptureFallback({ activeIndex }: { activeIndex: number }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    >
      <div
        className="relative w-[min(74vw,420px)] aspect-square transition-transform duration-1000 ease-out"
        style={{ transform: `rotate(${activeIndex * 32}deg)` }}
      >
        <div
          className="absolute inset-[10%] rounded-full border border-white/15"
          style={{
            background:
              'radial-gradient(circle at 32% 28%, rgba(242,241,236,0.16) 0%, rgba(44,48,56,0.45) 42%, rgba(11,12,14,0.92) 78%)',
            boxShadow: 'inset 0 1px 28px rgba(242,241,236,0.08)',
          }}
        />
        <div className="absolute inset-0 rounded-full border border-white/10 rotate-12 scale-y-[0.38]" />
        <div className="absolute inset-[6%] rounded-full border border-white/20 -rotate-12 scale-x-[0.38]" />
      </div>
    </div>
  );
}

export default function OrbitalSculpture({
  activeIndex,
  mouseRef,
  reducedMotion,
}: OrbitalSculptureProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        const id = requestAnimationFrame(() => setWebglReady(false));
        return () => cancelAnimationFrame(id);
      }
    } catch {
      const id = requestAnimationFrame(() => setWebglReady(false));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const fallback = <SculptureFallback activeIndex={activeIndex} />;

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      {webglReady ? (
        <CanvasErrorBoundary fallback={fallback}>
          <Canvas
            camera={{ position: [0, 0, 5.6], fov: 36 }}
            dpr={[1, 1.75]}
            frameloop={isVisible ? 'always' : 'demand'}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
            style={{ background: 'transparent' }}
          >
            {/* Studio softbox lighting — no neon, no cosmos */}
            <ambientLight intensity={0.22} color="#e6e8ec" />
            <directionalLight
              position={[5, 6, 4]}
              intensity={2.4}
              color="#f5f4f0"
            />
            <directionalLight
              position={[-6, -2, -3]}
              intensity={1.1}
              color="#b5bcc8"
            />
            <spotLight
              position={[0, 7, -4]}
              intensity={1.8}
              angle={0.45}
              penumbra={0.9}
              color="#e9ebef"
            />

            {/* Procedural studio lightformers for authentic dark-chrome reflections */}
            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.8}
                position={[0, 6, 4]}
                rotation={[Math.PI / 2.6, 0, 0]}
                scale={[12, 3, 1]}
                color="#f4f3ef"
              />
              <Lightformer
                form="rect"
                intensity={1.9}
                position={[-6, 1, 2]}
                rotation={[0, Math.PI / 2, 0]}
                scale={[8, 4, 1]}
                color="#c8ced6"
              />
              <Lightformer
                form="rect"
                intensity={2.4}
                position={[6, 2, -2]}
                rotation={[0, -Math.PI / 2.2, 0]}
                scale={[9, 2.5, 1]}
                color="#ffffff"
              />
              <Lightformer
                form="ring"
                intensity={0.9}
                position={[0, -5, 2]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={8}
                color="#5c626d"
              />
            </Environment>

            <SculptureMesh
              activeIndex={activeIndex}
              mouseRef={mouseRef}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

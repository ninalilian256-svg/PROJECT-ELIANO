"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Geometry — the brand mark extruded into a solid electric sculpture */
/* ------------------------------------------------------------------ */

const UNIT = 0.062; // world units per mark unit → 4.2 × 3.8 overall
const DEPTH = 0.6; // extrusion depth in world units
const ELECTRIC = "#2150ff"; // electronic-blue anodised metal

type Point = readonly [number, number];

/** Mark-space polygon → centred THREE.Shape (SVG y-down flipped to y-up). */
function polygon(points: readonly Point[]) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], index) => {
    const px = (x - 34) * UNIT;
    const py = (30.5 - y) * UNIT;
    if (index === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();
  return shape;
}

function rect(x: number, y: number, w: number, h: number) {
  return polygon([
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ]);
}

/**
 * Seven solid pieces, traced from the mark's 68 × 61 grid: the two notched
 * outer columns, the three centre bars and the two asymmetric bridges —
 * extruded together as one bevelled geometry.
 */
function buildMarkGeometry() {
  const shapes = [
    // Left column — notches cut from the outer (left) edge
    polygon([
      [0, 0],
      [17, 0],
      [17, 61],
      [0, 61],
      [0, 43],
      [9, 43],
      [9, 39],
      [0, 39],
      [0, 21],
      [9, 21],
      [9, 17],
      [0, 17],
    ]),
    // Right column — notches cut from the outer (right) edge
    polygon([
      [52, 0],
      [68, 0],
      [68, 17],
      [60, 17],
      [60, 21],
      [68, 21],
      [68, 39],
      [60, 39],
      [60, 43],
      [68, 43],
      [68, 61],
      [52, 61],
    ]),
    // Centre column — three stacked bars
    rect(21, 0, 27, 17),
    rect(21, 21, 27, 18),
    rect(21, 43, 27, 18),
    // Asymmetric bridges
    rect(48, 0, 4, 8),
    rect(17, 52, 4, 9),
  ];

  return new THREE.ExtrudeGeometry(shapes, {
    depth: DEPTH,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.045,
    bevelSegments: 4,
    curveSegments: 1,
  });
}

/* ------------------------------------------------------------------ */
/*  Sculpture                                                          */
/* ------------------------------------------------------------------ */

/**
 * Electric-blue mark orbited by a cyan ring and an orange ring. The group
 * follows the pointer with a frame-rate-independent ease, sways gently on
 * its own, and tilts / rises as the page scrolls.
 */
function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const geometry = useMemo(buildMarkGeometry, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      scroll.current = Math.min(
        1,
        Math.max(0, window.scrollY / Math.max(window.innerHeight, 1)),
      );
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    const t = state.clock.elapsedTime;
    const ease = 1 - Math.exp(-delta * 3.5);
    const { x: px, y: py } = pointer.current;
    const sc = scroll.current;

    const targetY = px * 0.55 + Math.sin(t * 0.32) * 0.13 + sc * 0.7;
    const targetX = py * 0.18 + Math.sin(t * 0.44) * 0.03 - sc * 0.16;

    g.rotation.y += (targetY - g.rotation.y) * ease;
    g.rotation.x += (targetX - g.rotation.x) * ease;
    g.position.set(px * 0.07, Math.sin(t * 0.8) * 0.045 - sc * 0.5, 0);

    if (ringA.current) {
      ringA.current.rotation.set(1.1 + sc * 0.25, 0.3, t * 0.09);
    }
    if (ringB.current) {
      ringB.current.rotation.set(1.32, -0.42, 0.5 - t * 0.06);
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={geometry} position={[0, 0, -DEPTH / 2]}>
        <meshPhysicalMaterial
          color={ELECTRIC}
          metalness={0.96}
          roughness={0.2}
          clearcoat={0.7}
          clearcoatRoughness={0.16}
          envMapIntensity={1.45}
        />
      </mesh>

      {/* Cyan orbit */}
      <mesh ref={ringA}>
        <torusGeometry args={[2.72, 0.024, 16, 160]} />
        <meshStandardMaterial
          color="#22e7ff"
          emissive="#0e7fa8"
          emissiveIntensity={0.55}
          metalness={0.85}
          roughness={0.2}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Orange orbit */}
      <mesh ref={ringB}>
        <torusGeometry args={[2.36, 0.016, 12, 140]} />
        <meshStandardMaterial
          color="#ff6a2b"
          emissive="#c23405"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.26}
          envMapIntensity={1.1}
        />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene — local light-formers build the environment map, so the      */
/*  metal has rich reflections without fetching any external HDR.      */
/* ------------------------------------------------------------------ */

function Scene() {
  return (
    <>
      <ambientLight intensity={0.45} color="#bcd4ff" />
      <directionalLight position={[3, 4, 9]} intensity={1.9} color="#e8f2ff" />
      <directionalLight position={[-6, -3, 5]} intensity={0.7} color="#22e7ff" />
      <directionalLight position={[6, 3, 4]} intensity={0.8} color="#ff7a45" />

      <Suspense fallback={null}>
        <Environment resolution={256} frames={1}>
          <color attach="background" args={["#030718"]} />
          {/* Broad cool softbox in front (camera side) — this is what the
              flat faces of the mark reflect, so it decides the electric-blue tone. */}
          <Lightformer
            form="rect"
            intensity={1.7}
            color="#bcdcff"
            position={[0, 1.2, 8]}
            scale={[12, 7, 1]}
            target={[0, 0, 0]}
          />
          {/* Bright ceiling — lights up the top bevels */}
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#ffffff"
            position={[0, 6, 2]}
            rotation-x={Math.PI / 2}
            scale={[12, 5, 1]}
          />
          {/* Tall cyan strip, front-left — crisp specular edges */}
          <Lightformer
            form="rect"
            intensity={4.2}
            color="#22e7ff"
            position={[-5.5, 0, 6]}
            scale={[1.6, 10, 1]}
            target={[0, 0, 0]}
          />
          {/* Orange strip, front-right — signal-orange rim reflections */}
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#ff7a3d"
            position={[5.5, 0, 6]}
            scale={[1.2, 9, 1]}
            target={[0, 0, 0]}
          />
          {/* Narrow hot highlight for a moving specular streak */}
          <Lightformer
            form="rect"
            intensity={4.5}
            color="#eaf8ff"
            position={[1.5, 4.2, 7]}
            scale={[0.5, 6, 1]}
            target={[0, 0, 0]}
          />
          {/* Electronic-blue bounce from below */}
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#1747ff"
            position={[0, -5.5, 4]}
            scale={[10, 3, 1]}
            target={[0, 0, 0]}
          />
        </Environment>
      </Suspense>

      <Sculpture />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Canvas wrapper                                                     */
/* ------------------------------------------------------------------ */

type HeroCanvasProps = {
  /** Fired once the WebGL renderer is created and the first frame is queued. */
  onReady?: () => void;
};

export default function HeroCanvas({ onReady }: HeroCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState(true);

  /* Pause the render loop whenever the hero is scrolled out of view. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`h-full w-full transition-opacity duration-700 ease-out ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 11.2], fov: 30 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        onCreated={() => {
          setShown(true);
          onReady?.();
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}

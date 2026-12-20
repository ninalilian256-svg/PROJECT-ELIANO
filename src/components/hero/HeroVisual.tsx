"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { MAZE_PATH } from "@/components/brand/maze";

/**
 * The Three.js scene is a large client-only bundle, so it is code-split and
 * only requested when the visitor actually gets the interactive version.
 */
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/*  Static fallback — gold-gradient mark with orbit rings              */
/* ------------------------------------------------------------------ */

function StaticSculpture() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative aspect-square w-full max-w-[min(100%,88svh)]">
        {/* Orbit rings */}
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffe7a3" />
              <stop offset="50%" stopColor="#c9973f" />
              <stop offset="100%" stopColor="#8a5f17" />
            </linearGradient>
          </defs>
          <ellipse
            cx="200"
            cy="200"
            rx="176"
            ry="124"
            transform="rotate(-22 200 200)"
            stroke="url(#hero-ring)"
            strokeWidth="1.8"
            opacity="0.8"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="148"
            ry="104"
            transform="rotate(36 200 200)"
            stroke="url(#hero-ring)"
            strokeWidth="1"
            opacity="0.45"
          />
        </svg>

        {/* Gold mark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 68 61"
            className="h-auto w-[60%] drop-shadow-[0_28px_45px_rgba(0,0,0,0.5)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hero-gold" x1="0.1" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#fff0bf" />
                <stop offset="35%" stopColor="#f0c35a" />
                <stop offset="70%" stopColor="#c9922f" />
                <stop offset="100%" stopColor="#8a5f17" />
              </linearGradient>
            </defs>
            <path d={MAZE_PATH} fill="url(#hero-gold)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HeroVisual                                                         */
/* ------------------------------------------------------------------ */

/**
 * Interactive gold labyrinth sculpture with an automatic static fallback.
 *
 * The 3D scene is only enabled when ALL of these hold:
 * - the viewport is at least 768px wide (small screens get the static mark)
 * - the visitor has not asked for reduced motion
 * - WebGL is available
 *
 * The static version renders on the server and on first paint, so there is
 * never a blank area and visitors without JavaScript still see the mark.
 */
export function HeroVisual({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<"fallback" | "pending" | "live">("fallback");

  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluate = () => {
      const allowed = !small.matches && !reduced.matches && supportsWebGL();
      setMode((current) => {
        if (!allowed) return "fallback";
        return current === "live" ? "live" : "pending";
      });
    };

    evaluate();
    small.addEventListener("change", evaluate);
    reduced.addEventListener("change", evaluate);

    return () => {
      small.removeEventListener("change", evaluate);
      reduced.removeEventListener("change", evaluate);
    };
  }, []);

  const live = mode === "live";

  return (
    <div className={`relative h-full w-full ${className}`} aria-hidden="true">
      {!live && <StaticSculpture />}

      {mode !== "fallback" && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            live ? "opacity-100" : "opacity-0"
          }`}
        >
          <HeroScene onReady={() => setMode("live")} />
        </div>
      )}
    </div>
  );
}

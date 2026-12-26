"use client";
import { useEffect, useRef } from "react";

/** Subtle accent cursor follower — desktop / fine pointers only. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = ring.current!;
    const d = dot.current!;
    r.style.opacity = "1";
    d.style.opacity = "1";
    let x = innerWidth / 2,
      y = innerHeight / 2,
      rx = x,
      ry = y,
      raf = 0,
      scale = 1;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      scale = t?.closest("a,button,[role=button],input,select,textarea,label") ? 1.9 : 1;
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      r.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${scale})`;
      d.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const leave = () => {
      r.style.opacity = "0";
      d.style.opacity = "0";
    };
    const enter = () => {
      r.style.opacity = "1";
      d.style.opacity = "1";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[95] h-9 w-9 rounded-full border border-[color:var(--accent)] opacity-0 transition-[scale,opacity] duration-300"
        style={{ transitionProperty: "opacity" }}
      />
      <div ref={dot} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[95] h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] opacity-0" />
    </>
  );
}

"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

/**
 * Scroll-linked movement. Positive speed moves against scroll, negative with it.
 * axis "x" enables horizontal opposite-direction bands.
 */
export function Parallax({
  children,
  speed = 0.2,
  axis = "y",
  className,
}: {
  children: ReactNode;
  speed?: number;
  axis?: "x" | "y";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const dist = speed * 100;
      gsap.fromTo(
        el,
        { [axis === "y" ? "yPercent" : "xPercent"]: axis === "y" ? dist * 0.5 : -dist },
        {
          [axis === "y" ? "yPercent" : "xPercent"]: axis === "y" ? -dist * 0.5 : dist,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  }, [speed, axis]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

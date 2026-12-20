"use client";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

type Variant = "up" | "left" | "right" | "clip" | "scale" | "fade" | "alternate";

const FROM: Record<Exclude<Variant, "alternate">, gsap.TweenVars> = {
  up: { y: 60, opacity: 0 },
  left: { x: -120, opacity: 0, rotate: -2 },
  right: { x: 120, opacity: 0, rotate: 2 },
  clip: { clipPath: "inset(100% 0% 0% 0% round 2rem)", opacity: 0, y: 40 },
  scale: { scale: 0.92, opacity: 0 },
  fade: { opacity: 0 },
};

const TO: gsap.TweenVars = {
  x: 0,
  y: 0,
  rotate: 0,
  scale: 1,
  opacity: 1,
  clipPath: "inset(0% 0% 0% 0% round 2rem)",
};

/**
 * Scroll-triggered reveal. `stagger` animates direct children in sequence.
 * `alternate` makes children enter from left / right / left / right.
 */
export function Reveal({
  children,
  variant = "up",
  stagger,
  delay = 0,
  duration = 1.1,
  className,
  as: Tag = "div",
  start = "top 85%",
}: {
  children: ReactNode;
  variant?: Variant;
  stagger?: number;
  delay?: number;
  duration?: number;
  className?: string;
  as?: ElementType;
  start?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const targets = stagger || variant === "alternate" ? (Array.from(el.children) as HTMLElement[]) : [el];
      targets.forEach((t, i) => {
        const v: Exclude<Variant, "alternate"> =
          variant === "alternate" ? (i % 2 === 0 ? "left" : "right") : variant;
        const toVars: gsap.TweenVars = { ...TO };
        if (v !== "clip") delete toVars.clipPath;
        gsap.fromTo(t, FROM[v], {
          ...toVars,
          duration,
          ease: "expo.out",
          delay: delay + (stagger ? i * stagger : variant === "alternate" ? (i % 2) * 0.08 : 0),
          ...(v === "clip" ? { clearProps: "clipPath" } : {}),
          scrollTrigger: { trigger: variant === "alternate" ? t : el, start, once: true },
        });
      });
    });
    return () => mm.revert();
  }, [variant, stagger, delay, duration, start]);

  return (
    <Tag ref={ref} className={className} data-reveal={stagger || variant === "alternate" ? "children" : "self"}>
      {children}
    </Tag>
  );
}

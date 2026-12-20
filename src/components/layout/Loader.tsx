"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { LogoIcon, WordmarkIcon } from "@/components/brand/Logo";

/** Branded intro — plays once per session, skipped for reduced motion. */
export function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = sessionStorage.getItem("eliano-intro");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setDone(true);
      return;
    }
    sessionStorage.setItem("eliano-intro", "1");
    const obj = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.fromTo(el.querySelectorAll("[data-bar]"), { scaleX: 0 }, { scaleX: 1, stagger: 0.12, duration: 0.6, ease: "expo.out" })
      .to(obj, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => setCount(Math.round(obj.v)) }, 0)
      .to(el.querySelector("[data-inner]"), { y: -30, opacity: 0, duration: 0.5, ease: "power2.in" }, "+=0.1")
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.2");
    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;
  return (
    <div
      ref={ref}
      id="eliano-loader"
      aria-hidden
      className="fixed inset-0 z-[100] grid place-items-center bg-forest text-cream"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div data-inner className="flex flex-col items-center gap-5">
        <LogoIcon size={84} tone="light" />
        <WordmarkIcon size={147} tone="light" className="h-auto w-[147px]" />
        <div className="mt-1 flex w-48 flex-col gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} data-bar className="block h-px origin-left bg-lime/70" style={{ width: `${100 - i * 25}%` }} />
          ))}
        </div>
        <span className="font-sans text-xs tracking-[0.4em] text-cream/60 tabular-nums">{String(count).padStart(3, "0")}</span>
      </div>
    </div>
  );
}

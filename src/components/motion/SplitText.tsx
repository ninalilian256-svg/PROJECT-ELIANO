"use client";
import { useEffect, useRef, type ElementType } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

/** Animated headline: words rise from a mask. */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  highlight = [],
  trigger = "scroll",
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  highlight?: string[];
  trigger?: "scroll" | "load";
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const words = el.querySelectorAll("[data-word]");
      gsap.fromTo(
        words,
        { yPercent: 115, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.06,
          delay,
          scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
        },
      );
    });
    return () => mm.revert();
  }, [trigger, delay]);

  const lines = text.split("\n");
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            const clean = word.replace(/[^\w']/g, "");
            const hl = highlight.includes(clean) || highlight.includes(word);
            return (
              <span key={wi} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span data-word className={`inline-block will-change-transform ${hl ? "accent-gradient-text" : ""}`}>
                  {word}
                  {wi < line.split(" ").length - 1 ? "\u00A0" : ""}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

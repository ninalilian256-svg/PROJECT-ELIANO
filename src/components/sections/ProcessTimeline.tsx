"use client";
import { useEffect, useRef } from "react";
import { gsap, MOTION_OK } from "@/lib/gsap";

type Step = { n: string; title: string; text: string; deliverables?: string[]; collaboration?: string };

/** Vertical timeline with a scroll-linked accent progress line and step activation. */
export function ProcessTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        el.querySelector("[data-progress]"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", scrub: 0.4 } },
      );
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step, i) => {
        gsap.fromTo(
          step.querySelector("[data-body]"),
          { opacity: 0.25, x: i % 2 === 0 ? -40 : 40 },
          { opacity: 1, x: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: step, start: "top 70%", toggleActions: "play none none reverse" } },
        );
        gsap.fromTo(
          step.querySelector("[data-dot]"),
          { scale: 0.4, backgroundColor: "rgba(0,0,0,0)" },
          { scale: 1, backgroundColor: "var(--accent)", duration: 0.5, scrollTrigger: { trigger: step, start: "top 60%", toggleActions: "play none none reverse" } },
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="hairline absolute top-0 bottom-0 left-[15px] border-l md:left-1/2" />
      <div
        aria-hidden
        data-progress
        className="absolute top-0 bottom-0 left-[15px] w-px origin-top bg-[color:var(--accent)] md:left-1/2"
      />
      <ol className="space-y-16 md:space-y-24">
        {steps.map((s, i) => (
          <li key={s.n} data-step className="relative grid gap-6 pl-12 md:grid-cols-2 md:gap-24 md:pl-0">
            <span
              data-dot
              aria-hidden
              className="absolute top-2 left-[8px] h-[15px] w-[15px] rounded-full border-2 border-[color:var(--accent)] md:left-1/2 md:-translate-x-[7px]"
            />
            <div className={`${i % 2 === 0 ? "md:text-right" : "md:order-2"}`}>
              <span className="display accent-gradient-text text-6xl md:text-8xl">{s.n}</span>
            </div>
            <div data-body className={i % 2 === 0 ? "" : "md:order-1 md:text-right"}>
              <h3 className="display text-3xl md:text-4xl">{s.title}</h3>
              <p className="text-muted mt-4 max-w-md text-lg leading-relaxed md:inline-block">{s.text}</p>
              {s.deliverables && (
                <div className={`mt-6 flex flex-wrap gap-2 ${i % 2 === 0 ? "" : "md:justify-end"}`}>
                  {s.deliverables.map((d) => (
                    <span key={d} className="surface rounded-full px-3 py-1.5 text-sm">
                      {d}
                    </span>
                  ))}
                </div>
              )}
              {s.collaboration && (
                <p className="text-faint mt-4 text-sm">
                  <span className="text-accent font-medium">Your involvement · </span>
                  {s.collaboration}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

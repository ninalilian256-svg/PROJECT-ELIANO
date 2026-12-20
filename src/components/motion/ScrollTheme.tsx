"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Four section variants ("themes"), mapped differently per display mode.
 * - paper:   default surface (cream in light mode, near-black forest in dark)
 * - sky:     supporting surface (sky tint in light, deep petrol in dark)
 * - inverse: deep forest in BOTH modes — keeps hero/3D scenes premium
 * - accent:  lime CTA moment in both modes
 */
const MODES = {
  light: {
    paper: { bg: "#F6F8EE", fg: "#122206", accent: "#4E6B15", scheme: "light" },
    sky: { bg: "#DFEEF4", fg: "#122206", accent: "#4E6B15", scheme: "light" },
    inverse: { bg: "#122906", fg: "#F6F8EE", accent: "#B8D94A", scheme: "dark" },
    accent: { bg: "#B8D94A", fg: "#122906", accent: "#122906", scheme: "light" },
  },
  dark: {
    paper: { bg: "#0A1407", fg: "#F0F5E4", accent: "#C2E15C", scheme: "dark" },
    sky: { bg: "#0C2126", fg: "#F0F5E4", accent: "#C2E15C", scheme: "dark" },
    inverse: { bg: "#122906", fg: "#F6F8EE", accent: "#B8D94A", scheme: "dark" },
    accent: { bg: "#B8D94A", fg: "#122906", accent: "#122906", scheme: "light" },
  },
} as const;

export const THEMES = MODES.light;
export type ThemeName = keyof (typeof MODES)["light"];
export const MODE_EVENT = "eliano:mode";

function apply(variant: string, instant = false) {
  const root = document.documentElement;
  const mode = root.dataset.mode === "dark" ? "dark" : "light";
  const t = MODES[mode][(variant as ThemeName) in MODES[mode] ? (variant as ThemeName) : "paper"];
  if (root.dataset.theme === variant && !instant && mode === root.dataset.appliedMode) return;
  root.dataset.theme = variant;
  root.dataset.appliedMode = mode;
  root.style.colorScheme = t.scheme;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  gsap.to(root, {
    "--bg": t.bg,
    "--fg": t.fg,
    "--accent": t.accent,
    duration: instant || reduce ? 0 : 0.9,
    ease: "power2.out",
    overwrite: true,
  });
}

/**
 * Watches every element with [data-bg] and smoothly tweens the page's
 * background / foreground / accent variables as each section reaches
 * the middle of the viewport. Re-applies when the display mode changes.
 */
export function ScrollTheme() {
  const pathname = usePathname();

  useEffect(() => {
    let triggers: ScrollTrigger[] = [];
    const onMode = () => apply(document.documentElement.dataset.theme || "paper");
    window.addEventListener(MODE_EVENT, onMode);
    const id = window.setTimeout(() => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-bg]"));
      if (!sections.length) return;
      apply(sections[0].dataset.bg || "paper", true);
      triggers = sections.map((s) =>
        ScrollTrigger.create({
          trigger: s,
          start: "top 50%",
          end: "bottom 50%",
          onToggle: (self) => self.isActive && apply(s.dataset.bg || "paper"),
        }),
      );
      ScrollTrigger.refresh();
    }, 60);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(MODE_EVENT, onMode);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  return null;
}

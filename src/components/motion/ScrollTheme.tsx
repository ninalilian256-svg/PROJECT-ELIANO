"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Four section variants ("themes"), mapped differently per display mode.
 * - paper:   light/primary surface (ice in light mode, near-black navy in dark)
 * - sky:     supporting surface (frost cyan in light, deep blue in dark)
 * - inverse: deep navy in BOTH modes — heroes, work sections and footer
 * - accent:  signal-orange CTA moment in both modes
 */
const MODES = {
  light: {
    paper: { bg: "#F4F7FF", fg: "#05081C", accent: "#1747FF", scheme: "light" },
    sky: { bg: "#E1F4FF", fg: "#05081C", accent: "#0A47D6", scheme: "light" },
    inverse: { bg: "#05081C", fg: "#EDF5FF", accent: "#22E7FF", scheme: "dark" },
    accent: { bg: "#FF5A1F", fg: "#05081C", accent: "#05081C", scheme: "light" },
  },
  dark: {
    paper: { bg: "#05081C", fg: "#EDF5FF", accent: "#22E7FF", scheme: "dark" },
    sky: { bg: "#081138", fg: "#EDF5FF", accent: "#22E7FF", scheme: "dark" },
    inverse: { bg: "#030616", fg: "#EDF5FF", accent: "#22E7FF", scheme: "dark" },
    accent: { bg: "#FF5A1F", fg: "#05081C", accent: "#05081C", scheme: "light" },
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

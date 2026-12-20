"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { MODE_EVENT } from "@/components/motion/ScrollTheme";

const KEY = "eliano-mode";

export function getMode(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.mode === "dark" ? "dark" : "light";
}

/** Light/dark display-mode toggle. Persists to localStorage. */
export function ModeToggle({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMode(getMode());
    setMounted(true);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => {
      if (localStorage.getItem(KEY)) return;
      const next = mq.matches ? "dark" : "light";
      document.documentElement.dataset.mode = next;
      setMode(next);
      window.dispatchEvent(new Event(MODE_EVENT));
    };
    mq.addEventListener("change", onSystem);
    return () => mq.removeEventListener("change", onSystem);
  }, []);

  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage unavailable */
    }
    setMode(next);
    window.dispatchEvent(new Event(MODE_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={mode === "dark"}
      className={`surface grid h-10 w-10 place-items-center rounded-full transition-colors hover:border-[color:var(--accent)] lg:h-11 lg:w-11 ${className}`}
    >
      {mounted && mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

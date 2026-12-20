"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef, type MouseEvent, type ReactNode } from "react";

type Variant = "primary" | "ghost" | "dark";

const styles: Record<Variant, string> = {
  primary: "btn-primary bg-lime text-forest hover:bg-[#c9e26b]",
  ghost: "surface text-[color:var(--fg)] hover:border-[color:var(--accent)]",
  dark: "bg-forest text-cream hover:bg-[#1c3a0a]",
};
const dot: Record<Variant, string> = {
  primary: "btn-primary-dot bg-forest text-lime",
  ghost: "bg-[color:var(--accent)] text-[color:var(--bg)]",
  dark: "bg-lime text-forest",
};

/** Magnetic pill button. Renders a Link when `href` is set, otherwise a <button>. */
export function Button({
  href,
  children,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
  className = "",
  external,
  size = "md",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  size?: "md" | "sm";
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (!ref.current || window.matchMedia("(pointer: coarse)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  const pad = size === "sm" ? "py-2 pl-4 pr-2 text-[0.82rem]" : "py-2.5 pl-6 pr-2.5 text-[0.95rem]";
  const inner = (
    <span
      ref={ref}
      className={`group inline-flex items-center gap-3 rounded-full font-medium transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${pad} ${styles[variant]} ${disabled ? "pointer-events-none opacity-60" : ""}`}
    >
      <span>{children}</span>
      <span
        className={`arrow-nudge grid place-items-center rounded-full ${size === "sm" ? "h-7 w-7" : "h-9 w-9"} ${dot[variant]}`}
      >
        <ArrowUpRight size={size === "sm" ? 14 : 17} />
      </span>
    </span>
  );

  const common = {
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    className: `inline-block rounded-full ${className}`,
  };

  if (href) {
    if (external)
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...common}>
          {inner}
        </a>
      );
    return (
      <Link href={href} {...common}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} disabled={disabled} onClick={onClick} {...common}>
      {inner}
    </button>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 font-medium text-accent ${className}`}>
      <span className="u-link">{children}</span>
      <span className="arrow-nudge inline-flex">
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

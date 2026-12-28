"use client";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { useRef, type MouseEvent, type ReactNode } from "react";

type Variant = "primary" | "ghost" | "dark";

const styles: Record<Variant, string> = {
  primary:
    "btn-primary bg-electric text-white shadow-[0_0_0_1px_rgba(34,231,255,0.25),0_18px_42px_-22px_rgba(23,71,255,0.95)] hover:bg-[#2d6bff]",
  ghost: "surface text-[color:var(--fg)] hover:border-[color:var(--accent)]",
  dark: "bg-ink text-ice hover:bg-[#131c4a]",
};
const dot: Record<Variant, string> = {
  primary: "btn-primary-dot bg-cyan text-ink",
  ghost: "bg-[color:var(--accent)] text-[color:var(--bg)]",
  dark: "bg-cyan text-ink",
};

/** Magnetic tech button. Renders a Link when `href` is set, otherwise a <button>. */
export function Button({
  href,
  children,
  variant = "primary",
  type = "button",
  disabled,
  onClick,
  className = "",
  external,
  download,
  icon = "arrow",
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
  download?: string | boolean;
  icon?: "arrow" | "download";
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

  const pad = size === "sm" ? "py-1.5 pl-4 pr-1.5 text-[0.8rem]" : "py-2 pl-6 pr-2 text-[0.95rem]";
  const inner = (
    <span
      ref={ref}
      className={`group inline-flex items-center gap-3 rounded-xl font-semibold transition-[transform,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${pad} ${styles[variant]} ${disabled ? "pointer-events-none opacity-60" : ""}`}
    >
      <span>{children}</span>
      <span
        className={`arrow-nudge grid place-items-center rounded-lg ${size === "sm" ? "h-7 w-7" : "h-9 w-9"} ${dot[variant]}`}
      >
        {icon === "download" ? <Download size={size === "sm" ? 14 : 17} /> : <ArrowUpRight size={size === "sm" ? 14 : 17} />}
      </span>
    </span>
  );

  const common = {
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    className: `inline-block rounded-xl ${className}`,
  };

  if (href) {
    if (download !== undefined)
      return (
        <a href={href} download={download} {...common}>
          {inner}
        </a>
      );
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
    <Link href={href} className={`group inline-flex items-center gap-2 font-semibold text-accent ${className}`}>
      <span className="u-link">{children}</span>
      <span className="arrow-nudge inline-flex">
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

import type { ReactNode } from "react";
import type { ThemeName } from "@/components/motion/ScrollTheme";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";

export function Section({
  bg,
  children,
  id,
  className = "",
  tight,
}: {
  bg: ThemeName;
  children: ReactNode;
  id?: string;
  className?: string;
  tight?: boolean;
}) {
  return (
    <section id={id} data-bg={bg} className={`relative ${tight ? "py-16 md:py-24" : "py-24 md:py-36"} ${className}`}>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  highlight,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  highlight?: string[];
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      {eyebrow && (
        <Reveal variant="fade">
          <p className={`eyebrow mb-5 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
            <span className="h-px w-8 bg-[color:var(--accent)]" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <SplitText text={title} highlight={highlight} className="display text-[clamp(2.25rem,5.4vw,4.75rem)]" />
      {description && (
        <Reveal delay={0.15}>
          <p className={`text-muted mt-6 max-w-2xl text-lg leading-relaxed ${align === "center" ? "mx-auto" : ""}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Placeholder({ children = "Placeholder" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[color:var(--accent)] px-2.5 py-0.5 text-[0.68rem] font-medium tracking-wider text-accent uppercase">
      {children}
    </span>
  );
}

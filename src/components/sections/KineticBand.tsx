import { Parallax } from "@/components/motion/Parallax";

/** Two oversized text rows that drift in opposite directions while scrolling. */
export function KineticBand({ top, bottom }: { top: string[]; bottom: string[] }) {
  const row = (words: string[], outline: boolean) => (
    <div className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center gap-10">
          <span
            className={`display text-[clamp(3rem,9vw,8rem)] ${outline ? "text-transparent [-webkit-text-stroke:1px_var(--fg)]" : ""}`}
          >
            {w}
          </span>
          <span className="h-3 w-3 rotate-45 bg-[color:var(--accent)]" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="relative overflow-hidden py-10 select-none">
      <Parallax axis="x" speed={0.12} className="flex -translate-x-[10%]">
        {row(top, false)}
      </Parallax>
      <Parallax axis="x" speed={-0.12} className="mt-2 flex -translate-x-[25%]">
        {row(bottom, true)}
      </Parallax>
    </div>
  );
}

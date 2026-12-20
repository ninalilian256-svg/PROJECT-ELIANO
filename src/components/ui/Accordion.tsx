"use client";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

export function Accordion({ items, defaultOpen = -1 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const base = useId();
  return (
    <div className="hairline divide-y border-y [&>*]:hairline">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b-${i}`;
        const panelId = `${base}-p-${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium transition-colors hover:text-[color:var(--accent)] md:text-xl"
              >
                <span>{item.q}</span>
                <span
                  className={`surface grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-500 ${isOpen ? "rotate-45 !border-[color:var(--accent)] text-accent" : ""}`}
                >
                  <Plus size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="text-muted max-w-3xl pb-7 leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

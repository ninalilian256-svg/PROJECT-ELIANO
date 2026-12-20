import { techCategories } from "@/content/tech";
import { TechLogo } from "@/components/ui/TechLogo";
import { Reveal } from "@/components/motion/Reveal";

export function TechGrid({ limit, detailed = false }: { limit?: number; detailed?: boolean }) {
  const cats = limit ? techCategories.slice(0, limit) : techCategories;
  return (
    <Reveal stagger={0.08} className={`grid gap-4 ${detailed ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {cats.map((cat, ci) => (
        <div key={cat.key} id={cat.key} className="card-lift surface rounded-[2rem] p-7">
          <div className="flex items-baseline justify-between">
            <h3 className="display text-xl md:text-2xl">{cat.title}</h3>
            <span className="text-faint text-sm tabular-nums">0{ci + 1}</span>
          </div>
          {detailed && <p className="text-muted mt-3 leading-relaxed">{cat.description}</p>}
          <ul className={`mt-6 grid gap-2 ${detailed ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2"}`}>
            {cat.items.map((t) => (
              <li
                key={t.name}
                className="group hairline flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition-colors hover:border-[color:var(--accent)]"
              >
                <span className="text-muted transition-colors group-hover:text-[color:var(--accent)]">
                  <TechLogo icon={t.icon} name={t.name} size={18} />
                </span>
                <span className="truncate">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Reveal>
  );
}

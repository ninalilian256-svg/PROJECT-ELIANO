"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { projectCategories, type Project } from "@/content/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";

export function WorkGallery({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const reduce = useReducedMotion();

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (cat === "All" || p.category === cat) &&
        (!term || [p.title, p.summary, p.industry, p.category, ...p.tech].join(" ").toLowerCase().includes(term)),
    );
  }, [projects, cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${cat === c ? "bg-lime text-forest" : "surface hover:border-[color:var(--accent)]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="surface flex items-center gap-3 rounded-full px-5 py-3 md:w-80">
          <Search size={16} className="text-faint" />
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects, tech, industry…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-[color:color-mix(in_oklab,var(--fg)_40%,transparent)]"
          />
        </label>
      </div>

      <p className="text-faint mt-6 text-sm" aria-live="polite">
        {list.length} {list.length === 1 ? "project" : "projects"}
      </p>

      <motion.div layout={!reduce} className="mt-8 grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout={!reduce}
              initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={i % 2 ? "md:mt-24" : ""}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && (
        <div className="surface mt-8 rounded-[2rem] p-12 text-center">
          <p className="display text-2xl">No projects match that search.</p>
          <button onClick={() => { setQ(""); setCat("All"); }} className="text-accent u-link mt-4">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}

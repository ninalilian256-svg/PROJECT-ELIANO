import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { DeviceMockup } from "@/components/ui/DeviceMockup";
import { Placeholder } from "@/components/ui/Section";

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block" aria-label={`View project: ${project.title}`}>
      <div className="overflow-hidden rounded-[1.75rem]">
        <div className="transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.035]">
          <DeviceMockup project={project} compact={!large} />
        </div>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-accent font-medium">{project.category}</span>
            <span className="text-faint">· {project.industry}</span>
            {project.demo && <Placeholder>Demonstration</Placeholder>}
          </div>
          <h3 className={`display ${large ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}>{project.title}</h3>
          <p className="text-muted mt-3 max-w-xl leading-relaxed">{project.summary}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.slice(0, 4).map((t) => (
              <li key={t} className="surface rounded-full px-3 py-1 text-xs">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <span className="surface grid h-14 w-14 shrink-0 place-items-center rounded-full transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-lime group-hover:text-forest">
          <ArrowUpRight size={20} />
          <span className="sr-only">View Project</span>
        </span>
      </div>
    </Link>
  );
}

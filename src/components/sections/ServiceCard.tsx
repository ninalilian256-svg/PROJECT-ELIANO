import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";
import { ServiceIcon } from "@/components/ui/Icons";

export function ServiceCard({ service, useHomeTitle }: { service: Service; useHomeTitle?: boolean }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card-lift surface group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 md:p-9"
    >
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(23,71,255,0.32),transparent_68%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
      <div
        aria-hidden
        className="absolute -bottom-28 -left-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.2),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
      />
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[color:var(--accent)]/40 text-accent transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110">
          <ServiceIcon name={service.icon} size={26} />
        </span>
        <span className="text-faint font-sans text-sm tabular-nums">
          {service.number} <span className="mx-1">/</span> {service.category}
        </span>
      </div>
      <h3 className="display mt-10 text-2xl md:text-[2rem]">{useHomeTitle ? (service.homeTitle ?? service.title) : service.title}</h3>
      <p className="text-muted mt-4 leading-relaxed">{service.short}</p>
      <span className="text-accent mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium">
        <span className="u-link">Explore service</span>
        <span className="arrow-nudge inline-flex">
          <ArrowUpRight size={16} />
        </span>
      </span>
    </Link>
  );
}

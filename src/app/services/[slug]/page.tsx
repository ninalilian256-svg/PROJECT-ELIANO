import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { ServiceIcon } from "@/components/ui/Icons";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { services, getService } from "@/content/services";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: s.short, openGraph: { title: `${s.title} — ELIANO`, description: s.short } };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const related = s.related.map(getService).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const relatedProjects = projects.filter((p) => p.tech.some((t) => s.tech.includes(t))).slice(0, 2);
  const shown = relatedProjects.length ? relatedProjects : projects.slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${s.number} — ${s.title}`}
        title={s.heroHeadline}
        description={s.short}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/contact">Start a Project</Button>
          <span className="surface grid h-14 w-14 place-items-center rounded-full text-accent">
            <ServiceIcon name={s.icon} size={24} />
          </span>
        </div>
      </PageHero>

      {/* Introduction */}
      <Section bg="paper">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Introduction</p>
          <ScrollWords className="display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.15] lg:col-span-9" text={s.description} />
        </div>
      </Section>

      {/* Challenges */}
      <Section bg="paper">
        <div className="container-x">
          <SectionHeading eyebrow="Business challenges" title={"What usually\nstands in the way."} highlight={["way."]} className="mb-14" />
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-3">
            {s.challenges.map((c, i) => (
              <div key={c.title} className="card-lift surface rounded-[2rem] p-8">
                <span className="display accent-gradient-text text-5xl">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{c.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Solution + capabilities */}
      <Section bg="inverse">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our solution" title={"How ELIANO\napproaches it."} highlight={["ELIANO"]} />
            <Reveal className="mt-8">
              <p className="text-muted text-lg leading-relaxed">{s.solution}</p>
            </Reveal>
          </div>
          <div>
            <p className="eyebrow mb-6">Features & capabilities</p>
            <Reveal stagger={0.06} as="ul" className="grid gap-3 sm:grid-cols-2">
              {s.capabilities.map((c) => (
                <li key={c} className="surface flex items-center gap-3 rounded-2xl px-5 py-4">
                  <span className="h-2 w-2 shrink-0 rotate-45 bg-[color:var(--accent)]" />
                  {c}
                </li>
              ))}
            </Reveal>
            <p className="eyebrow mt-10 mb-4">Potential deliverables</p>
            <div className="flex flex-wrap gap-2">
              {s.deliverables.map((d) => (
                <span key={d} className="hairline rounded-full border px-3 py-1.5 text-sm">
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Approach */}
      <Section bg="sky">
        <div className="container-x">
          <SectionHeading eyebrow="Development approach" title={"Four deliberate\nmovements."} highlight={["deliberate"]} className="mb-14" />
          <Reveal stagger={0.1} className="grid gap-px overflow-hidden rounded-[2rem] md:grid-cols-4">
            {s.approach.map((a, i) => (
              <div key={a.title} className="surface-strong p-8">
                <span className="text-accent text-sm tabular-nums">Step 0{i + 1}</span>
                <h3 className="display mt-4 text-2xl">{a.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{a.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Tech considerations */}
      <Section bg="sky">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Technology considerations" title={"Decisions we\nmake with you."} highlight={["you."]} />
          <div>
            <Reveal stagger={0.08} className="space-y-4">
              {s.techConsiderations.map((t) => (
                <div key={t} className="hairline flex gap-4 border-b pb-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[color:var(--accent)]" />
                  <p className="text-muted leading-relaxed">{t}</p>
                </div>
              ))}
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2">
              {s.tech.map((t) => (
                <span key={t} className="surface rounded-full px-3 py-1.5 text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Related projects */}
      <Section bg="inverse">
        <div className="container-x">
          <SectionHeading eyebrow="Related projects" title={"Concepts in\nthis space."} highlight={["space."]} className="mb-14" />
          <div className="grid gap-12 md:grid-cols-2">
            {shown.map((p, i) => (
              <Reveal key={p.slug} variant={i % 2 ? "right" : "left"}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section bg="paper">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title={"Questions,\nanswered."} highlight={["answered."]} />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={s.faqs} defaultOpen={0} />
          </div>
        </div>
      </Section>

      {/* Related services */}
      <Section bg="paper" tight>
        <div className="container-x">
          <p className="eyebrow mb-8">Related services</p>
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <ServiceCard key={r.slug} service={r} />
            ))}
          </Reveal>
        </div>
      </Section>

      <CTASection title={`Ready to start\nyour project?`} button="Start a Project" />
    </>
  );
}

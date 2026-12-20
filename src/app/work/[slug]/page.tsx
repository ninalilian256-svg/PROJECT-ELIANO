import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading, Placeholder } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { DeviceMockup } from "@/components/ui/DeviceMockup";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects, getProject } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.title} (Demonstration)`, description: p.summary } : {};
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const related = projects.filter((x) => x.slug !== p.slug).slice(0, 2);

  const meta = [
    { k: "Client", v: p.client ?? "Not applicable — concept project" },
    { k: "Industry", v: p.industry },
    { k: "Category", v: p.category },
    { k: "Status", v: p.demo ? "Demonstration" : p.year },
  ];

  return (
    <>
      <PageHero eyebrow={`${p.category} · ${p.industry}`} title={p.title} description={p.summary} crumbs={[{ label: "Work", href: "/work" }, { label: p.title }]}>
        {p.demo && (
          <div className="surface inline-flex max-w-xl flex-col gap-2 rounded-2xl p-4">
            <Placeholder>Demonstration project</Placeholder>
            <p className="text-muted text-sm">This is an illustrative concept created to show ELIANO&apos;s approach. It does not represent a real client.</p>
          </div>
        )}
      </PageHero>

      <Section bg="sky" tight>
        <div className="container-x">
          <Reveal variant="clip">
            <div className="group">
              <DeviceMockup project={p} />
            </div>
          </Reveal>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map((m) => (
              <div key={m.k} className="hairline border-t pt-4">
                <dt className="eyebrow">{m.k}</dt>
                <dd className="mt-2">{m.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section bg="paper">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="Overview" title="The brief." />
            </div>
          </div>
          <div className="space-y-14 lg:col-span-8">
            <Reveal>
              <p className="text-xl leading-relaxed">{p.overview}</p>
            </Reveal>
            {[
              ["Business challenge", p.challenge],
              ["Strategy", p.strategy],
              ["Design approach", p.design],
            ].map(([k, v], i) => (
              <Reveal key={k} variant={i % 2 ? "right" : "left"} className="hairline border-t pt-8">
                <h2 className="display text-3xl">{k}</h2>
                <p className="text-muted mt-4 text-lg leading-relaxed">{v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Development process" title={"How it\nwas built."} highlight={["built."]} />
            <Reveal stagger={0.08} as="ol" className="mt-10 space-y-4">
              {p.development.map((d, i) => (
                <li key={d} className="surface flex items-center gap-5 rounded-2xl p-5">
                  <span className="text-accent text-sm tabular-nums">0{i + 1}</span>
                  {d}
                </li>
              ))}
            </Reveal>
          </div>
          <div>
            <p className="eyebrow mb-6">Technology stack</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="surface rounded-full px-4 py-2">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4">
              <Parallax speed={0.1}>
                <div className="group">
                  <DeviceMockup project={p} compact />
                </div>
              </Parallax>
              <Parallax speed={-0.1} className="mt-12">
                <div className="group">
                  <DeviceMockup project={{ ...p, palette: { ...p.palette, from: p.palette.to, to: p.palette.from } }} compact />
                </div>
              </Parallax>
            </div>
            <p className="text-faint mt-4 text-xs">Interface compositions are illustrative mockups.</p>
          </div>
        </div>
      </Section>

      <Section bg="sky" tight>
        <div className="container-x">
          <SectionHeading eyebrow="Results" title="Outcomes." />
          <Reveal className="mt-8">
            {p.results && p.results.length ? (
              <ul className="grid gap-4 md:grid-cols-3">
                {p.results.map((r) => (
                  <li key={r} className="surface rounded-2xl p-6">
                    {r}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="hairline rounded-[2rem] border border-dashed p-8">
                <p className="text-muted max-w-2xl leading-relaxed">
                  As a demonstration project, there are no measured results to report. ELIANO only publishes outcomes that have been verified
                  and approved by the client.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x">
          <p className="eyebrow mb-10">Related projects</p>
          <div className="grid gap-12 md:grid-cols-2">
            {related.map((r, i) => (
              <Reveal key={r.slug} variant={i % 2 ? "right" : "left"}>
                <ProjectCard project={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}

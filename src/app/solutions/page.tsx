import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { solutions } from "@/content/solutions";
import { getService } from "@/content/services";

export const metadata: Metadata = {
  title: "Solutions",
  description: "How ELIANO solves business problems with technology — management systems, CRM, ERP, booking platforms, portals, dashboards, SaaS and custom platforms.",
};

export default function SolutionsPage() {
  const left = solutions.filter((_, i) => i % 2 === 0);
  const right = solutions.filter((_, i) => i % 2 === 1);
  const Card = ({ s, i }: { s: (typeof solutions)[number]; i: number }) => (
    <article id={s.slug} className="card-lift surface rounded-[2rem] p-8 md:p-10">
      <span className="text-faint text-sm tabular-nums">{String(i + 1).padStart(2, "0")}</span>
      <h2 className="display mt-6 text-3xl md:text-4xl">{s.title}</h2>
      <p className="text-muted mt-4 leading-relaxed">{s.purpose}</p>
      <p className="eyebrow mt-8 mb-3">Potential benefits</p>
      <ul className="space-y-2">
        {s.benefits.map((b) => (
          <li key={b} className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rotate-45 bg-[color:var(--accent)]" />
            {b}
          </li>
        ))}
      </ul>
      <div className="hairline mt-8 flex flex-wrap gap-2 border-t pt-6 text-sm">
        <span className="text-faint mr-1">Built through:</span>
        {s.services.map((slug) => {
          const sv = getService(slug);
          return sv ? (
            <Link key={slug} href={`/services/${slug}`} className="u-link text-accent">
              {sv.title}
            </Link>
          ) : null;
        })}
      </div>
    </article>
  );

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={"Problems solved\nthrough software."}
        highlight={["software."]}
        description="Below are the types of systems ELIANO designs and builds. Each one is tailored to the organisation it serves — these are capabilities, not off-the-shelf products."
        crumbs={[{ label: "Solutions" }]}
      />

      <Section bg="paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we can build"
            title={"Ten ways technology\nmoves business forward."}
            highlight={["forward."]}
            className="mb-20"
          />
          <div className="grid gap-6 md:grid-cols-2">
            <Parallax speed={0.06} className="flex flex-col gap-6">
              {left.map((s) => (
                <Reveal key={s.slug} variant="left">
                  <Card s={s} i={solutions.indexOf(s)} />
                </Reveal>
              ))}
            </Parallax>
            <Parallax speed={-0.06} className="flex flex-col gap-6 md:pt-32">
              {right.map((s) => (
                <Reveal key={s.slug} variant="right">
                  <Card s={s} i={solutions.indexOf(s)} />
                </Reveal>
              ))}
            </Parallax>
          </div>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          {[
            { k: "Understand", v: "We start with the problem, the people and the process — not with a feature list." },
            { k: "Tailor", v: "We design a solution that fits your workflow, integrating with tools you already rely on." },
            { k: "Evolve", v: "We launch focused, measure real usage and keep improving as your needs change." },
          ].map((c, i) => (
            <Reveal key={c.k} variant={i % 2 ? "right" : "left"} delay={i * 0.08}>
              <span className="display accent-gradient-text text-7xl">0{i + 1}</span>
              <h3 className="display mt-4 text-3xl">{c.k}</h3>
              <p className="text-muted mt-3 text-lg leading-relaxed">{c.v}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection title={"Have a problem\nworth solving?"} />
    </>
  );
}

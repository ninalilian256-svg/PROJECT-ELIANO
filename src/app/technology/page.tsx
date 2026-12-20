import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { TechGrid } from "@/components/sections/TechGrid";
import { KineticBand } from "@/components/sections/KineticBand";
import { techCategories } from "@/content/tech";

export const metadata: Metadata = {
  title: "Technology",
  description: "The frontend, backend, mobile, database, cloud, DevOps, AI and integration technologies ELIANO works with.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology & engineering"
        title={"Modern stack.\nTimeless principles."}
        highlight={["Timeless"]}
        description="We choose technology for fit, maturity and maintainability. This is the toolkit we typically work with — every project gets a stack chosen for its needs."
        crumbs={[{ label: "Technology" }]}
      >
        <nav aria-label="Technology categories" className="flex flex-wrap gap-2">
          {techCategories.map((c) => (
            <a key={c.key} href={`#${c.key}`} className="surface rounded-full px-4 py-2 text-sm hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              {c.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section bg="paper">
        <div className="container-x">
          <TechGrid detailed />
        </div>
      </Section>

      <section data-bg="inverse">
        <KineticBand top={["Performance", "Security", "Scalability"]} bottom={["Accessibility", "Observability", "Maintainability"]} />
      </section>

      <Section bg="inverse">
        <div className="container-x">
          <SectionHeading eyebrow="Engineering principles" title={"How we build."} highlight={["build."]} className="mb-16" />
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["Type-safe by default", "Typed languages and schemas catch whole classes of bugs before they reach users."],
              ["Tested continuously", "Automated tests run on every change; critical journeys are covered end to end."],
              ["Secure by design", "Least-privilege access, validated input, encrypted secrets and dependency scanning."],
              ["Observable in production", "Structured logs, metrics and alerts tell us about issues before users do."],
              ["Accessible", "Semantic markup, keyboard support and contrast checks are part of done."],
              ["Documented", "Architecture notes and runbooks so your product never depends on one person."],
            ].map(([k, v], i) => (
              <div key={k} className="card-lift surface rounded-[2rem] p-8">
                <span className="text-accent text-sm tabular-nums">0{i + 1}</span>
                <h3 className="display mt-5 text-2xl">{k}</h3>
                <p className="text-muted mt-3 leading-relaxed">{v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <CTASection title={"Need a technical\npartner?"} />
    </>
  );
}

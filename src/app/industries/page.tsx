import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "Software for e-commerce, healthcare, finance, education, real estate, logistics, hospitality, professional services and startups.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={"Every sector has\nits own physics."}
        highlight={["physics."]}
        description="We learn the rules, pressures and opportunities of your industry before proposing a line of code."
        crumbs={[{ label: "Industries" }]}
      />

      {industries.map((ind, i) => (
        <Section key={ind.slug} bg={i % 3 === 0 ? "paper" : i % 3 === 1 ? "inverse" : "sky"} tight id={ind.slug}>
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <Reveal variant={i % 2 ? "right" : "left"} className="lg:col-span-5">
              <span className="text-faint text-sm tabular-nums">{String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}</span>
              <h2 className="display mt-4 text-[clamp(2.25rem,5vw,4rem)]">{ind.title}</h2>
              <p className="text-muted mt-5 text-lg leading-relaxed">{ind.intro}</p>
              <Link href={`/industries/${ind.slug}`} className="group text-accent mt-8 inline-flex items-center gap-2 font-medium">
                <span className="u-link">Explore {ind.title}</span>
                <span className="arrow-nudge inline-flex">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </Reveal>
            <Reveal stagger={0.08} className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <List title="Common challenges" items={ind.challenges} />
              <List title="Software opportunities" items={ind.opportunities} />
              <List title="Potential solutions" items={ind.solutions} />
            </Reveal>
          </div>
        </Section>
      ))}

      <CTASection title={"Your industry,\nour engineering."} />
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="surface rounded-[1.75rem] p-6">
      <h3 className="eyebrow">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((x) => (
          <li key={x} className="text-muted flex gap-2.5 leading-snug">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--accent)]" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

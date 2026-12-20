import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Button } from "@/components/ui/Button";
import { industries, getIndustry } from "@/content/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  return ind ? { title: `${ind.title} Software`, description: ind.intro } : {};
}

export default async function IndustryDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const others = industries.filter((i) => i.slug !== slug).slice(0, 4);

  const blocks = [
    { t: "Common business challenges", items: ind.challenges },
    { t: "Relevant software opportunities", items: ind.opportunities },
    { t: "Potential digital solutions", items: ind.solutions },
  ];

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={ind.title}
        description={ind.short}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: ind.title }]}
      >
        <Button href="/contact">Discuss your project</Button>
      </PageHero>

      <Section bg="paper">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Context</p>
          <ScrollWords className="display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.15] lg:col-span-9" text={ind.intro} />
        </div>
      </Section>

      <Section bg="paper">
        <div className="container-x">
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-3">
            {blocks.map((b, i) => (
              <div key={b.t} className="card-lift surface rounded-[2rem] p-8">
                <span className="display accent-gradient-text text-5xl">0{i + 1}</span>
                <h2 className="mt-6 text-xl font-semibold">{b.t}</h2>
                <ul className="mt-5 space-y-3">
                  {b.items.map((x) => (
                    <li key={x} className="text-muted flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[color:var(--accent)]" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="How ELIANO contributes" title={"Our role in\nyour progress."} highlight={["progress."]} />
          <Reveal>
            <p className="text-muted text-xl leading-relaxed">{ind.contribution}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/solutions" variant="ghost">
                See solutions
              </Button>
              <Button href="/work" variant="ghost">
                View work
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section bg="sky" tight>
        <div className="container-x">
          <p className="eyebrow mb-8">Other industries</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/industries/${o.slug}`} className="card-lift surface rounded-[1.75rem] p-6">
                <h3 className="display text-xl">{o.title}</h3>
                <p className="text-muted mt-2 text-sm">{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}

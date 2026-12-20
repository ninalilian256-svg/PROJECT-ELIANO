import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { faqCategories } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about working with ELIANO — services, pricing, timelines, development, technology, maintenance and collaboration.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-");

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqCategories.flatMap((c) => c.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } }))),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="FAQ"
        title={"Answers, before\nyou ask."}
        highlight={["Answers,"]}
        description="Everything you might want to know about working with ELIANO. Can't find your question? Get in touch."
        crumbs={[{ label: "FAQ" }]}
      >
        <nav aria-label="FAQ categories" className="flex flex-wrap gap-2">
          {faqCategories.map((c) => (
            <a key={c.category} href={`#${slug(c.category)}`} className="surface rounded-full px-4 py-2 text-sm hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              {c.category}
            </a>
          ))}
        </nav>
      </PageHero>

      <Section bg="paper">
        <div className="container-x space-y-20">
          {faqCategories.map((c, i) => (
            <div key={c.category} id={slug(c.category)} className="grid scroll-mt-32 gap-8 lg:grid-cols-12">
              <Reveal variant={i % 2 ? "right" : "left"} className="lg:col-span-4">
                <span className="text-faint text-sm tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="display mt-2 text-4xl">{c.category}</h2>
              </Reveal>
              <div className="lg:col-span-8">
                <Accordion items={c.items} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTASection title={"Still have\nquestions?"} button="Ask us directly" />
    </>
  );
}

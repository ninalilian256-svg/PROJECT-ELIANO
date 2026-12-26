import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { InsightsList } from "@/components/sections/InsightsList";
import { formatDate } from "@/lib/format";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { posts } from "@/content/posts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Original thinking from ELIANO on software strategy, design and engineering.",
};

export default function InsightsPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const featured = sorted.find((p) => p.featured) ?? sorted[0];
  const recent = sorted.filter((p) => p.slug !== featured.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={"Notes on building\nbetter software."}
        highlight={["better"]}
        description="Practical perspectives on strategy, design and engineering from the ELIANO studio."
        crumbs={[{ label: "Insights" }]}
      />

      <Section bg="paper" tight>
        <div className="container-x">
          <p className="eyebrow mb-8">Featured article</p>
          <Reveal variant="clip">
            <Link href={`/insights/${featured.slug}`} className="group surface grid overflow-hidden rounded-[2.5rem] lg:grid-cols-2">
              <div className="brand-duotone relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                <Image src={featured.image} alt="" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-14">
                <p className="text-accent text-sm font-medium">{featured.category}</p>
                <h2 className="display mt-4 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05]">{featured.title}</h2>
                <p className="text-muted mt-5 text-lg leading-relaxed">{featured.excerpt}</p>
                <p className="text-faint mt-6 text-sm">
                  {formatDate(featured.date)} · {featured.readTime} · {featured.author}
                </p>
                {/* The whole card is the link, so the CTA is presentational —
                    nesting a second <a> here would be invalid HTML. */}
                <span className="mt-8 inline-flex items-center gap-2 font-medium text-accent">
                  <span className="u-link">Read article</span>
                  <span className="arrow-nudge inline-flex">
                    <ArrowUpRight size={16} />
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </Section>

      <Section bg="paper" tight>
        <div className="container-x">
          <p className="eyebrow mb-8">Recent</p>
          <Reveal variant="alternate" className="grid gap-6 md:grid-cols-3">
            {recent.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="card-lift surface rounded-[1.75rem] p-7">
                <p className="text-accent text-xs font-medium tracking-wider uppercase">{p.category}</p>
                <h3 className="display mt-3 text-xl leading-snug">{p.title}</h3>
                <p className="text-faint mt-4 text-sm">{formatDate(p.date)}</p>
              </Link>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x">
          <h2 className="display mb-12 text-[clamp(2rem,4vw,3.5rem)]">All articles</h2>
          <InsightsList posts={sorted} />
        </div>
      </Section>

      {site.newsletterEnabled && (
        <Section bg="sky">
          <div className="container-x grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-4">Newsletter</p>
              <h2 className="display text-[clamp(2rem,4.5vw,3.75rem)]">Considered ideas, occasionally.</h2>
              <p className="text-muted mt-4 max-w-md leading-relaxed">New articles and studio notes — no spam, unsubscribe anytime.</p>
            </div>
            <NewsletterForm />
          </div>
        </Section>
      )}
    </>
  );
}

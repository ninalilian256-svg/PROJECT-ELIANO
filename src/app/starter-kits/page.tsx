import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { starterKits, kitIncludes, kitSteps } from "@/content/starter-kits";

export const metadata: Metadata = {
  title: "Starter Kits",
  description:
    "Original, dependency-free website starter kits from ELIANO — ready-to-edit HTML, CSS and JavaScript templates for landing pages, portfolios and professional services sites.",
};

const highlights = ["3 starter kits", "HTML · CSS · JS", "No build step", "Free to download"];

export default function StarterKitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client starter kits"
        title={"A head start.\nYours to ship."}
        highlight={["ship."]}
        description="Original, dependency-free website templates from ELIANO. Download the source, swap in your brand and publish — or use one as the brief for a custom build."
        crumbs={[{ label: "Starter Kits" }]}
      >
        <ul className="flex flex-wrap gap-2">
          {highlights.map((h) => (
            <li
              key={h}
              className="surface rounded-full px-4 py-2 font-mono text-[0.68rem] tracking-[0.12em] text-[color:var(--fg)] uppercase"
            >
              {h}
            </li>
          ))}
        </ul>
      </PageHero>

      <Section bg="paper" id="kits">
        <div className="container-x">
          <SectionHeading
            eyebrow="The kits"
            title={"Pick your\nstarting point."}
            highlight={["point."]}
            description="Three complete templates, each with a live preview you can click through and a .zip download containing the full source and a README."
            className="mb-16"
          />

          <div className="grid gap-8">
            {starterKits.map((kit, i) => {
              const flip = i % 2 === 1;
              return (
                <Reveal key={kit.slug} variant="up" delay={i * 0.04}>
                  <article className="surface card-lift overflow-hidden rounded-[2rem] lg:grid lg:grid-cols-12">
                    <a
                      href={kit.previewHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live preview of ${kit.title}`}
                      className={`group flex flex-col bg-ink lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[420px] lg:flex-1">
                        <Image
                          src={kit.image}
                          alt={`Browser preview of the ${kit.name} ${kit.category.toLowerCase()} template`}
                          fill
                          sizes="(min-width: 1024px) 56vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                        />
                      </div>
                      <span className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#070c24] px-5 py-3.5">
                        <span className="font-mono text-[0.65rem] tracking-[0.18em] text-cyan uppercase">{kit.category}</span>
                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-ice transition-colors group-hover:text-cyan">
                          Open live preview
                          <ArrowUpRight size={14} />
                        </span>
                      </span>
                    </a>

                    <div className={`flex flex-col p-7 md:p-9 lg:col-span-5 lg:p-10 ${flip ? "lg:order-1" : ""}`}>
                      <div className="flex items-center justify-between gap-3">
                        <span className="eyebrow">Kit {String(i + 1).padStart(2, "0")}</span>
                        <span className="text-faint font-mono text-[0.68rem] tracking-[0.12em] uppercase">
                          {kit.fileSize} · .zip
                        </span>
                      </div>
                      <h3 className="display mt-4 text-3xl text-balance md:text-4xl">{kit.title}</h3>
                      <p className="text-muted mt-4 leading-relaxed">{kit.description}</p>

                      <p className="hairline mt-6 border-t pt-5 text-sm">
                        <span className="text-faint font-mono text-[0.65rem] tracking-[0.14em] uppercase">Best for</span>
                        <span className="mt-1.5 block text-[color:var(--fg)]">{kit.bestFor}</span>
                      </p>

                      <ul className="mt-6 grid gap-2.5">
                        {kit.features.map((f) => (
                          <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[color:var(--accent)]/15 text-accent">
                              <Check size={12} strokeWidth={3} />
                            </span>
                            <span className="text-muted">{f}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="hairline mt-7 flex flex-wrap gap-x-4 gap-y-1 border-t pt-5 font-mono text-[0.65rem] tracking-[0.1em] text-faint uppercase">
                        {kit.files.map((f) => (
                          <span key={f}>{f}</span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Button href={kit.downloadHref} download icon="download">
                          Download .zip
                        </Button>
                        <Button href={kit.previewHref} variant="ghost" external>
                          Live preview
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="text-faint mt-10 text-center text-sm">
            Free to download and adapt for your own or client projects. No email required.
          </p>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x">
          <SectionHeading
            eyebrow="What's inside"
            title={"Built to be opened\nand edited."}
            highlight={["edited."]}
            description="Every kit is small on purpose: plain files you can read in any editor, with nothing hidden behind a build tool."
            className="mb-16"
          />
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {kitIncludes.map((item, i) => (
              <div key={item.title} className="card-lift surface rounded-[2rem] p-8">
                <span className="text-accent font-mono text-xs tracking-[0.14em]">0{i + 1}</span>
                <h3 className="display mt-5 text-2xl">{item.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section bg="sky" tight>
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="How to use"
              title={"From download\nto live."}
              highlight={["live."]}
              description="Three steps, no tooling required. If you would rather hand it over, our team can tailor or rebuild the template for you."
            />
          </div>
          <div className="grid content-start gap-4 lg:col-span-7">
            {kitSteps.map((step, i) => (
              <Reveal key={step.title} variant="up" delay={i * 0.06}>
                <div className="surface flex gap-5 rounded-[1.5rem] p-6 md:p-7">
                  <span className="display accent-gradient-text text-4xl leading-none">0{i + 1}</span>
                  <div>
                    <h3 className="display text-xl md:text-2xl">{step.title}</h3>
                    <p className="text-muted mt-2 leading-relaxed">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal variant="up" delay={0.18}>
              <p className="text-muted rounded-2xl border border-dashed border-[color:var(--fg)]/25 p-5 text-sm leading-relaxed">
                <strong className="text-[color:var(--fg)]">A note on sample content:</strong> names, logos, quotes, projects
                and figures inside the kits are illustrative placeholders for layout purposes. Replace them with your own
                real, approved content before publishing.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTASection
        title={"Rather we\nbuilt it for you?"}
        text="Starter kits are a head start. When you need strategy, custom design or engineering, our team can tailor a kit or build your product from the ground up."
        button="Start a Project"
      />
    </>
  );
}

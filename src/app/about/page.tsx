import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading, Placeholder } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { KineticBand } from "@/components/sections/KineticBand";
import { Button } from "@/components/ui/Button";
import { team, values, whyEliano } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "ELIANO is a software development studio engineering ideas into digital reality — with precision, clarity and long-term thinking.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ELIANO"
        title={"Engineering ideas\ninto digital reality."}
        highlight={["reality."]}
        description="We are a software development studio for organisations that want their technology to be as considered as their brand."
        crumbs={[{ label: "About" }]}
      />

      {/* Intro + image */}
      <Section bg="paper">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Company" title={"A studio for\nserious software."} highlight={["serious"]} />
            <Reveal delay={0.1}>
              <p className="text-muted mt-8 text-lg leading-relaxed">
                ELIANO designs and develops websites, web applications, mobile apps, custom software and business systems. We bring strategy,
                design and engineering together so that every product we deliver is coherent — from the first conversation to the final
                deployment and beyond.
              </p>
            </Reveal>
          </div>
          <Reveal variant="clip">
            <div className="brand-duotone relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
              <Parallax speed={0.15} className="absolute -inset-y-[12%] inset-x-0">
                <Image
                  src="/images/about-studio.jpg"
                  alt="Abstract studio composition in ELIANO electronic blue, cyan and orange"
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  loading="eager"
                  className="object-cover"
                />
              </Parallax>
              <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 z-10 flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-ink/70 px-5 py-3 text-ice backdrop-blur-md">
                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-ice uppercase">ELIANO Studio</span>
                <span className="font-mono text-[0.65rem] tracking-[0.2em] text-cyan uppercase">Design × Engineering</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Story */}
      <Section bg="paper">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-[color:var(--accent)]" /> Our story
            </p>
          </div>
          <div className="lg:col-span-8">
            <ScrollWords
              className="display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.15]"
              accentWords={["precision", "care"]}
              text="ELIANO was founded on a simple belief: businesses deserve software built with the same precision and care as the products and services they offer."
            />
            {/* TODO: Replace with ELIANO's real founding story, dates and milestones. */}
            <Reveal className="mt-10">
              <p className="text-muted max-w-2xl leading-relaxed">
                Too often, digital projects are rushed, over-promised or handed over without a plan for what comes next. We set out to work
                differently — with honest scoping, deliberate design and engineering that holds up long after launch.
              </p>
              <p className="text-faint mt-4 text-sm">Company milestones will be added here as they are confirmed.</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Mission & vision */}
      <Section bg="inverse">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            { k: "Mission", v: "To help organisations evolve by designing and engineering digital products that are useful, reliable and beautifully made." },
            { k: "Vision", v: "A world where every business — not only the largest — has access to software crafted with world-class care." },
          ].map((m, i) => (
            <Reveal key={m.k} variant={i ? "right" : "left"}>
              <div className="surface grain relative h-full overflow-hidden rounded-[2.5rem] p-10 md:p-14">
                <p className="eyebrow">{m.k}</p>
                <p className="display mt-8 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1]">{m.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section bg="inverse">
        <div className="container-x">
          <SectionHeading eyebrow="Core values" title={"What we stand for."} highlight={["stand"]} className="mb-16" />
          <Reveal variant="alternate" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="card-lift surface rounded-[2rem] p-8">
                <span className="text-accent text-sm tabular-nums">0{i + 1}</span>
                <h3 className="display mt-6 text-3xl">{v.title}</h3>
                <p className="text-muted mt-4 leading-relaxed">{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <section data-bg="sky">
        <KineticBand top={["Precision", "Clarity", "Ownership"]} bottom={["Craft", "Longevity", "Partnership"]} />
      </section>

      {/* Philosophy + technology thinking */}
      <Section bg="sky">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our philosophy" title={"Less, but\nbetter."} highlight={["better."]} />
            <Reveal className="mt-8 space-y-4">
              <p className="text-muted text-lg leading-relaxed">
                We believe the best software feels inevitable — as if it could not have been designed any other way. Getting there means
                removing everything that doesn&apos;t serve the user or the business.
              </p>
              <p className="text-muted text-lg leading-relaxed">
                We favour clarity over cleverness, evidence over opinion, and steady progress over heroic sprints.
              </p>
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow="On technology" title={"Tools serve\nthe idea."} highlight={["idea."]} />
            <Reveal stagger={0.1} className="mt-8 space-y-4">
              {[
                "Choose mature, well-supported technologies over fashionable ones.",
                "Design architecture for the next three years, not the next three weeks.",
                "Automate testing and delivery so quality doesn't depend on heroics.",
                "Use AI and automation responsibly, where they add real value.",
              ].map((t) => (
                <div key={t} className="hairline flex gap-4 border-b pb-4">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[color:var(--accent)]" />
                  <p className="text-muted leading-relaxed">{t}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section bg="paper">
        <div className="container-x">
          <SectionHeading eyebrow="Team" title={"The people\nbehind ELIANO."} highlight={["ELIANO."]} />
          {team.length ? (
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((m, i) => (
                <article key={m.name} className="card-lift surface group overflow-hidden rounded-[2rem]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(circle_at_28%_12%,rgba(23,71,255,0.6),transparent_58%),radial-gradient(circle_at_88%_82%,rgba(255,90,31,0.3),transparent_55%),linear-gradient(160deg,#0b1233,#05081c)]">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt={`Portrait of ${m.name}`}
                        fill
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center">
                        <span className="display text-6xl text-ice/20">{m.name.slice(0, 1)}</span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,8,28,0.72),transparent_45%)]" />
                    <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-ink/55 px-3 py-1 font-mono text-[0.65rem] tracking-[0.2em] text-cyan uppercase backdrop-blur-md">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="p-6 md:p-7">
                    <p className="display text-2xl">{m.name}</p>
                    <p className="text-accent mt-1.5 font-mono text-[0.68rem] font-medium tracking-[0.14em] uppercase">{m.role}</p>
                    {m.bio && <p className="text-muted mt-4 text-sm leading-relaxed">{m.bio}</p>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <Reveal className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {["Strategy", "Design", "Engineering", "Delivery"].map((r) => (
                <div key={r} className="hairline flex aspect-[4/5] flex-col justify-between rounded-[2rem] border border-dashed p-6">
                  <Placeholder>Profile coming soon</Placeholder>
                  <div>
                    <p className="display text-2xl">{r}</p>
                    <p className="text-faint mt-1 text-sm">Team profiles will be published with each member&apos;s approval.</p>
                  </div>
                </div>
              ))}
            </Reveal>
          )}
        </div>
      </Section>

      {/* Why work with us */}
      <Section bg="paper">
        <div className="container-x">
          <SectionHeading eyebrow="Why ELIANO" title={"Why businesses\nwork with us."} highlight={["us."]} className="mb-16" />
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-2">
            {whyEliano.map((w) => (
              <div key={w.title} className="surface flex gap-6 rounded-[2rem] p-8">
                <span className="mt-2 h-3 w-3 shrink-0 rotate-45 bg-[color:var(--accent)]" />
                <div>
                  <h3 className="text-xl font-semibold">{w.title}</h3>
                  <p className="text-muted mt-2 leading-relaxed">{w.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
          <div className="mt-14">
            <Button href="/careers" variant="ghost">
              Join the team
            </Button>
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}

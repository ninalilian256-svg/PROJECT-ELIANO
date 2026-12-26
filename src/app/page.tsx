import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { Button, TextLink } from "@/components/ui/Button";
import { Section, SectionHeading, Placeholder } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Parallax } from "@/components/motion/Parallax";
import { KineticBand } from "@/components/sections/KineticBand";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { TechGrid } from "@/components/sections/TechGrid";
import { services, homeServiceSlugs } from "@/content/services";
import { projects } from "@/content/projects";
import { industries } from "@/content/industries";
import { homeProcess } from "@/content/process";
import { testimonials, whyEliano } from "@/content/site";

export default function HomePage() {
  const homeServices = homeServiceSlugs.map((s) => services.find((x) => x.slug === s)!);
  const colA = homeServices.filter((_, i) => i % 2 === 0);
  const colB = homeServices.filter((_, i) => i % 2 === 1);
  const featured = projects.filter((p) => p.featured);
  const homeIndustries = ["ecommerce-retail", "healthcare", "finance-fintech", "education", "real-estate", "logistics-transportation", "professional-services", "startups-technology"]
    .map((s) => industries.find((i) => i.slug === s)!)
    .filter(Boolean);

  return (
    <>
      {/* ─────────── HERO ─────────── */}
      <section data-bg="inverse" className="grain bg-ink relative flex min-h-[100svh] items-center overflow-hidden pt-36 pb-28 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_72%)]" />
          <div className="aurora absolute top-[-22%] right-[-12%] h-[54rem] w-[54rem] rounded-full bg-[radial-gradient(circle,rgba(23,71,255,0.55),transparent_62%)]" />
          <div className="aurora absolute top-[16%] right-[18%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(34,231,255,0.22),transparent_62%)] [animation-delay:-6s]" />
          <div className="aurora absolute bottom-[-28%] left-[-16%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.3),transparent_62%)] [animation-delay:-10s]" />
        </div>

        <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[56%]">
          <div className="absolute top-1/2 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.22),rgba(34,231,255,0.12)_45%,transparent_70%)] blur-2xl" />
          <div className="h-full w-full opacity-75 lg:opacity-100">
            <HeroVisual />
          </div>
        </div>
        {/* Cinematic scrim so the wordmark stays crisp over the sculpture. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink from-6% via-ink/90 via-50% to-ink/25 lg:from-ink/95 lg:via-ink/55 lg:to-transparent"
        />

        <div className="container-x relative">
          <Reveal variant="fade" delay={0.08}>
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <p className="eyebrow flex items-center gap-3">
                <span className="h-2 w-2 rotate-45 bg-orange" />
                Software Development Studio
              </p>
              <span className="hidden h-px w-14 bg-ice/20 sm:block" />
              <span className="text-faint font-mono text-[0.68rem] tracking-[0.18em] uppercase">Design × Engineering</span>
            </div>
          </Reveal>
          <SplitText
            as="h1"
            trigger="load"
            delay={0.16}
            text="ELIANO"
            className="display hero-brand text-[clamp(4.75rem,15vw,11.5rem)] leading-[0.82] tracking-[-0.06em]"
          />
          <Reveal delay={0.36}>
            <p className="display mt-6 max-w-4xl text-[clamp(1.55rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.035em]">
              Digital experiences. <span className="accent-gradient-text">Engineered for what&apos;s next.</span>
            </p>
          </Reveal>
          <Reveal delay={0.52}>
            <p className="text-muted mt-7 max-w-xl text-lg leading-relaxed md:text-xl">
              We design and develop powerful digital products, intelligent systems, and software solutions that help businesses evolve.
            </p>
          </Reveal>
          <Reveal delay={0.66} className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact">Start a Project</Button>
            <Button href="/work" variant="ghost">
              Explore Our Work
            </Button>
          </Reveal>
        </div>

        <div className="container-x pointer-events-none absolute inset-x-0 bottom-7 hidden items-center justify-between md:flex">
          <span className="flex items-center gap-3 font-mono text-[0.68rem] tracking-[0.25em] text-ice/55 uppercase">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ice/15 bg-ice/5 text-cyan">
              <ArrowDown size={14} className="animate-bounce" />
            </span>
            Scroll to explore
          </span>
          <span className="font-mono text-[0.68rem] tracking-[0.25em] text-ice/45 uppercase">
            Web <span className="text-orange">·</span> Mobile <span className="text-orange">·</span> Systems <span className="text-orange">·</span>{" "}
            Integrations
          </span>
        </div>
      </section>

      {/* ─────────── BRAND INTRO ─────────── */}
      <Section bg="paper">
        <div className="container-x">
          <Reveal variant="fade">
            <p className="eyebrow mb-10 flex items-center gap-3">
              <span className="h-px w-8 bg-[color:var(--accent)]" /> Who we are
            </p>
          </Reveal>
          <ScrollWords
            className="display max-w-6xl text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.08]"
            accentWords={["ELIANO", "precision", "evolve."]}
            text="ELIANO is a software development studio. We turn complex business challenges into elegant digital products — engineered with precision, designed for people, and built to evolve."
          />
          <Reveal variant="alternate" className="mt-20 grid gap-6 md:grid-cols-3">
            {[
              { k: "Who we are", v: "A focused team of designers and engineers who care about the details that make software feel effortless." },
              { k: "What we build", v: "Websites, web and mobile applications, custom software, business systems and the integrations that connect them." },
              { k: "Our difference", v: "Strategy, design and engineering under one roof — with honest communication and long-term thinking at every step." },
            ].map((c, i) => (
              <div key={c.k} className="hairline border-t pt-6">
                <span className="text-accent text-sm tabular-nums">0{i + 1}</span>
                <h3 className="display mt-3 text-2xl">{c.k}</h3>
                <p className="text-muted mt-3 leading-relaxed">{c.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <section data-bg="paper" className="relative">
        <KineticBand top={["Websites", "Web Apps", "Mobile", "Systems"]} bottom={["Design", "Engineering", "Integrations", "Automation"]} />
      </section>

      {/* ─────────── SERVICES ─────────── */}
      <Section bg="paper" id="services">
        <div className="container-x">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="What we do"
              title={"Services engineered\naround outcomes."}
              highlight={["outcomes."]}
              description="From the first line of strategy to the hundredth release, we cover the full lifecycle of digital products."
            />
            <Reveal>
              <TextLink href="/services">All services</TextLink>
            </Reveal>
          </div>
          <div className="mt-20 grid gap-6 md:grid-cols-2">
            <Parallax speed={0.08} className="flex flex-col gap-6">
              {colA.map((s) => (
                <Reveal key={s.slug} variant="left">
                  <ServiceCard service={s} useHomeTitle />
                </Reveal>
              ))}
            </Parallax>
            <Parallax speed={-0.08} className="flex flex-col gap-6 md:pt-28">
              {colB.map((s) => (
                <Reveal key={s.slug} variant="right">
                  <ServiceCard service={s} useHomeTitle />
                </Reveal>
              ))}
            </Parallax>
          </div>
        </div>
      </Section>

      {/* ─────────── FEATURED WORK ─────────── */}
      <Section bg="sky" id="work">
        <div className="container-x">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Selected work" title={"Crafted for\nimpact."} highlight={["impact."]} />
            <Reveal className="max-w-sm">
              <Placeholder>Illustrative projects</Placeholder>
              <p className="text-muted mt-3 text-sm leading-relaxed">
                These are demonstration concepts showing the kind of work we do. They will be replaced with authorised ELIANO case studies.
              </p>
            </Reveal>
          </div>
          <div className="mt-20 space-y-24 md:space-y-36">
            {featured.map((p, i) => (
              <div key={p.slug} className={`grid items-center gap-10 md:grid-cols-12 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <Reveal variant={i % 2 ? "right" : "left"} className="md:col-span-8">
                  <ProjectCard project={p} large />
                </Reveal>
                <Parallax speed={i % 2 ? 0.15 : -0.15} className="hidden md:col-span-4 md:block">
                  <span className="display text-faint block text-[10rem] leading-none">0{i + 1}</span>
                  <p className="text-muted mt-4 max-w-xs leading-relaxed">{p.overview}</p>
                </Parallax>
              </div>
            ))}
          </div>
          <div className="mt-20 flex justify-center">
            <Button href="/work" variant="ghost">
              View all work
            </Button>
          </div>
        </div>
      </Section>

      {/* ─────────── WHY ELIANO ─────────── */}
      <Section bg="inverse">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Why ELIANO"
                title={"Built with\nintention."}
                highlight={["intention."]}
                description="We combine product thinking, design craft and engineering discipline. The result is software that performs today and adapts tomorrow."
              />
              <Reveal className="mt-10">
                <TextLink href="/about">More about us</TextLink>
              </Reveal>
            </div>
          </div>
          <Reveal variant="alternate" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {whyEliano.map((w, i) => (
              <div key={w.title} className={`card-lift surface rounded-[2rem] p-8 ${i % 2 ? "sm:translate-y-12" : ""}`}>
                <span className="display accent-gradient-text text-4xl">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{w.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{w.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* ─────────── PROCESS ─────────── */}
      <Section bg="inverse" id="process">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title={"A process designed\nfor clarity."} highlight={["clarity."]} align="center" className="mb-24" />
          <ProcessTimeline steps={homeProcess} />
          <div className="mt-24 flex justify-center">
            <Button href="/process" variant="ghost">
              Explore our process
            </Button>
          </div>
        </div>
      </Section>

      {/* ─────────── TECHNOLOGY ─────────── */}
      <Section bg="paper">
        <div className="container-x">
          <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Technology"
              title={"The right tools,\nchosen deliberately."}
              highlight={["deliberately."]}
              description="We select technologies by fit — performance, longevity and your team's ability to maintain them."
            />
            <Reveal>
              <TextLink href="/technology">Full technology overview</TextLink>
            </Reveal>
          </div>
          <TechGrid limit={4} />
        </div>
      </Section>

      {/* ─────────── INDUSTRIES ─────────── */}
      <Section bg="sky">
        <div className="container-x">
          <SectionHeading eyebrow="Industries" title={"Sector insight,\nengineering depth."} highlight={["depth."]} className="mb-16" />
          <ul className="hairline border-t">
            {homeIndustries.map((ind, i) => (
              <Reveal as="li" key={ind.slug} variant={i % 2 ? "right" : "left"} className="hairline border-b">
                <Link href={`/industries/${ind.slug}`} className="group flex items-center justify-between gap-6 py-7 md:py-9">
                  <span className="flex items-baseline gap-6">
                    <span className="text-faint w-8 text-sm tabular-nums">0{i + 1}</span>
                    <span className="display text-3xl transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-4 group-hover:text-[color:var(--accent)] md:text-6xl">
                      {ind.title}
                    </span>
                  </span>
                  <span className="text-muted hidden max-w-xs text-right text-sm lg:block">{ind.short}</span>
                  <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:rotate-45 group-hover:text-[color:var(--accent)]" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* ─────────── TESTIMONIALS ─────────── */}
      <Section bg="inverse">
        <div className="container-x">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Client voices" title={"In their words."} highlight={["words."]} />
            <Reveal>
              <Placeholder>Placeholder testimonials</Placeholder>
            </Reveal>
          </div>
          <Reveal variant="alternate" className="mt-16 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="surface flex h-full flex-col rounded-[2rem] p-8">
                <span className="display text-accent text-6xl leading-none">“</span>
                <blockquote className="text-muted mt-2 flex-1 text-lg leading-relaxed">{t.quote}</blockquote>
                <figcaption className="hairline mt-8 flex items-center gap-4 border-t pt-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-dashed border-[color:var(--accent)] text-accent text-xs">?</span>
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="text-faint text-sm">{t.role}</span>
                  </span>
                  {t.placeholder && <span className="ml-auto"><Placeholder /></span>}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </>
  );
}

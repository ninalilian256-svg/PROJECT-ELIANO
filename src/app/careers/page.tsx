import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CareersForm } from "@/components/forms/CareersForm";
import { benefits, culture, openings, opportunities } from "@/content/careers";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join ELIANO — a studio for designers and engineers who care about craft.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={"Do the best work\nof your career."}
        highlight={["best"]}
        description="We're building a studio for people who care deeply about craft, clarity and the people who use what we make."
        crumbs={[{ label: "Careers" }]}
      />

      <Section bg="paper">
        <div className="container-x">
          <SectionHeading eyebrow="Culture" title={"How we work\ntogether."} highlight={["together."]} className="mb-16" />
          <Reveal variant="alternate" className="grid gap-4 md:grid-cols-2">
            {culture.map((c, i) => (
              <div key={c.title} className="card-lift surface rounded-[2rem] p-8">
                <span className="text-accent text-sm tabular-nums">0{i + 1}</span>
                <h3 className="display mt-5 text-3xl">{c.title}</h3>
                <p className="text-muted mt-3 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Working philosophy" title={"Craft, curiosity,\ncandour."} highlight={["candour."]} />
            <Reveal className="mt-8">
              <p className="text-muted text-lg leading-relaxed">
                We value thoughtful work over long hours, and outcomes over activity. We give people context, trust and room to do their
                best thinking.
              </p>
            </Reveal>
          </div>
          <div>
            <p className="eyebrow mb-6">Opportunities</p>
            <Reveal stagger={0.08} as="ul" className="space-y-3">
              {opportunities.map((o) => (
                <li key={o} className="surface flex items-center gap-4 rounded-2xl p-5">
                  <span className="h-2 w-2 shrink-0 rotate-45 bg-[color:var(--accent)]" />
                  {o}
                </li>
              ))}
            </Reveal>
            {benefits.length > 0 && (
              <>
                <p className="eyebrow mt-10 mb-6">Benefits</p>
                <ul className="flex flex-wrap gap-2">
                  {benefits.map((b) => (
                    <li key={b} className="surface rounded-full px-4 py-2 text-sm">
                      {b}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </Section>

      <Section bg="sky" id="openings">
        <div className="container-x">
          <SectionHeading eyebrow="Current openings" title={openings.length ? "Open roles." : "No open roles — yet."} className="mb-12" />
          {openings.length ? (
            <ul className="hairline border-t">
              {openings.map((o) => (
                <li key={o.id} className="hairline flex flex-col gap-2 border-b py-6 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="display text-2xl">{o.title}</h3>
                    <p className="text-muted mt-1">{o.summary}</p>
                  </div>
                  <span className="text-faint text-sm">
                    {o.type} · {o.location}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="surface max-w-3xl rounded-[2rem] p-8 md:p-10">
              <p className="text-lg leading-relaxed">
                We don&apos;t have any open positions right now. If you&apos;re a designer or engineer who shares our values, we&apos;d still love to
                hear from you — send an open application below and we&apos;ll keep it on file for future opportunities.
              </p>
              <p className="text-faint mt-4 text-sm">
                Prefer email? Write to{" "}
                <a href={`mailto:${site.contact.careersEmail}`} className="text-accent u-link">
                  {site.contact.careersEmail}
                </a>
                .
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      <Section bg="paper" id="apply">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Apply" title={openings.length ? "Apply now." : "Open application."} />
            <p className="text-muted mt-6 text-sm leading-relaxed">
              Application data is used solely for recruitment and deleted on request. See our Privacy Policy for details.
            </p>
          </div>
          <div className="lg:col-span-8">
            <CareersForm defaultRole={openings.length ? "" : "Open application"} />
          </div>
        </div>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { fullProcess } from "@/content/process";

export const metadata: Metadata = {
  title: "Our Process",
  description: "The ELIANO development methodology — from initial consultation to deployment and continuous improvement.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={"Method, not\nmagic."}
        highlight={["magic."]}
        description="A transparent, eight-stage methodology that keeps you informed, reduces risk and produces software you can build on."
        crumbs={[{ label: "Process" }]}
      />

      <Section bg="paper" tight>
        <div className="container-x">
          <Reveal stagger={0.08} className="grid gap-4 md:grid-cols-4">
            {[
              { k: "Transparent", v: "Shared backlog, regular demos and honest reporting." },
              { k: "Iterative", v: "Working software early and often — not one big reveal." },
              { k: "Collaborative", v: "Your experts shape the product at every stage." },
              { k: "Accountable", v: "Clear deliverables and decision points at each step." },
            ].map((c) => (
              <div key={c.k} className="surface rounded-[1.75rem] p-7">
                <h2 className="display text-2xl">{c.k}</h2>
                <p className="text-muted mt-3 text-sm leading-relaxed">{c.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x">
          <SectionHeading eyebrow="Eight stages" title={"From first call\nto continuous growth."} highlight={["growth."]} align="center" className="mb-24" />
          <ProcessTimeline steps={fullProcess} />
        </div>
      </Section>

      <Section bg="sky">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Client collaboration"
            title={"You're part of\nthe team."}
            highlight={["team."]}
            description="Great software is built with deep domain knowledge — yours. We create a rhythm of collaboration that respects your time."
          />
          <Reveal stagger={0.08} className="space-y-4">
            {[
              ["Kick-off workshop", "Align on goals, roles and ways of working."],
              ["Regular check-ins", "Short, focused updates at an agreed cadence."],
              ["Sprint demos", "See and test working software at each milestone."],
              ["Shared workspace", "Backlog, decisions and documents in one place."],
              ["Acceptance testing", "Your team validates before anything goes live."],
            ].map(([k, v]) => (
              <div key={k} className="hairline flex items-start justify-between gap-6 border-b pb-4">
                <h3 className="font-semibold">{k}</h3>
                <p className="text-muted max-w-xs text-right text-sm">{v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Section>

      <CTASection title={"Let's start with\na conversation."} button="Book an initial consultation" />
    </>
  );
}

import type { Metadata } from "next";
import { Clock, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with ELIANO. Tell us about your idea and we'll help you find the smartest way to build it.",
};

const contactFaq = [
  { q: "What happens after I submit the form?", a: "We review your inquiry, and if it's a fit we'll propose a short call to understand your goals in more detail. If we're not the right partner, we'll tell you." },
  { q: "Is my information kept confidential?", a: "Yes. Inquiry data is stored securely, used only to respond to you, and never sold. We're happy to sign an NDA before detailed discussions." },
  { q: "I don't have a detailed brief yet. Should I still get in touch?", a: "Absolutely. Many projects start with an idea and a problem. Part of our job is helping shape the brief." },
  { q: "Do I need to know my budget?", a: "A rough range helps us recommend the right approach. If you're unsure, choose 'Not sure yet' and we'll discuss options." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={"Let's build something\nmeaningful."}
        highlight={["meaningful."]}
        description="Tell us about your project. The more context you share, the more useful our first conversation will be."
        crumbs={[{ label: "Contact" }]}
      />

      <Section bg="paper">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <aside className="space-y-6 lg:col-span-4">
            <Reveal variant="left" className="surface rounded-[2rem] p-8">
              <Mail className="text-accent" size={22} />
              <h2 className="mt-5 text-lg font-semibold">Email us directly</h2>
              <a href={`mailto:${site.contact.email}`} className="u-link mt-2 inline-block text-xl">
                {site.contact.email}
              </a>
              {site.contact.phone && (
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="u-link mt-2 block">
                  {site.contact.phone}
                </a>
              )}
            </Reveal>
            <Reveal variant="left" delay={0.08} className="surface rounded-[2rem] p-8">
              <Clock className="text-accent" size={22} />
              <h2 className="mt-5 text-lg font-semibold">Response expectations</h2>
              <p className="text-muted mt-2 leading-relaxed">{site.contact.responseTime}</p>
            </Reveal>
            <Reveal variant="left" delay={0.16} className="surface rounded-[2rem] p-8">
              <ShieldCheck className="text-accent" size={22} />
              <h2 className="mt-5 text-lg font-semibold">Your data</h2>
              <p className="text-muted mt-2 text-sm leading-relaxed">
                We only collect what&apos;s needed to respond. IP addresses are stored as one-way hashes for spam prevention. Request
                deletion anytime at {site.contact.privacyEmail}.
              </p>
            </Reveal>
            <Reveal variant="left" delay={0.24} className="px-2">
              <h2 className="eyebrow mb-4">Social</h2>
              <ul className="flex flex-wrap gap-2">
                {site.socials.map((s) =>
                  s.href ? (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="surface rounded-full px-4 py-2 text-sm hover:border-[color:var(--accent)]">
                        {s.label}
                      </a>
                    </li>
                  ) : (
                    <li key={s.label} className="hairline text-faint rounded-full border border-dashed px-4 py-2 text-sm">
                      {s.label} · soon
                    </li>
                  ),
                )}
              </ul>
            </Reveal>
          </aside>
          <Reveal variant="right" className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Before you write" title={"Common\nquestions."} highlight={["questions."]} />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={contactFaq} />
          </div>
        </div>
      </Section>
    </>
  );
}

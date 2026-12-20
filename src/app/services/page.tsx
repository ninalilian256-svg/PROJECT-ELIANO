import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/Icons";
import { services, getService } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Website, web application and mobile development, custom and enterprise software, UI/UX design, APIs, integrations, automation and support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={"Everything your\nproduct needs."}
        highlight={["product"]}
        description="Ten disciplines, one coherent team. Engage us for a single service or for the complete journey from idea to evolution."
        crumbs={[{ label: "Services" }]}
      >
        <nav aria-label="Services index" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="surface rounded-full px-4 py-2 text-sm transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {services.map((s, i) => (
        <Section key={s.slug} bg={i % 2 ? "inverse" : "paper"} id={s.slug} tight>
          <div className="container-x">
            <div className="grid gap-12 lg:grid-cols-12">
              <Reveal variant={i % 2 ? "right" : "left"} className="lg:col-span-5">
                <div className="lg:sticky lg:top-32">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[color:var(--accent)]/40 text-accent">
                      <ServiceIcon name={s.icon} size={26} />
                    </span>
                    <span className="text-faint text-sm tabular-nums">
                      {s.number} / {s.category}
                    </span>
                  </div>
                  <h2 className="display mt-8 text-[clamp(2.25rem,4.5vw,3.75rem)]">{s.title}</h2>
                  <p className="text-muted mt-6 text-lg leading-relaxed">{s.description}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button href={`/services/${s.slug}`}>Explore {s.title.split(" ")[0]}</Button>
                    <Button href="/contact" variant="ghost">
                      Discuss a project
                    </Button>
                  </div>
                </div>
              </Reveal>
              <Reveal stagger={0.08} className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <Block title="Problems it solves" items={s.problems} />
                <Block title="Key capabilities" items={s.capabilities} />
                <Block title="Potential deliverables" items={s.deliverables} />
                <div className="surface rounded-[1.75rem] p-7">
                  <h3 className="eyebrow">Relevant technologies</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.tech.map((t) => (
                      <li key={t} className="hairline rounded-full border px-3 py-1 text-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <h3 className="eyebrow mt-8">Related services</h3>
                  <ul className="mt-4 space-y-2 text-sm">
                    {s.related.map((r) => {
                      const rs = getService(r);
                      return rs ? (
                        <li key={r}>
                          <Link href={`/services/${r}`} className="u-link">
                            {rs.title}
                          </Link>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </Section>
      ))}

      <CTASection title={"Not sure which\nservice you need?"} text="Describe your challenge and we'll recommend the right combination of services — honestly." button="Talk to ELIANO" />
    </>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="surface rounded-[1.75rem] p-7">
      <h3 className="eyebrow">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-[0.95rem] leading-snug">
            <Check size={16} className="mt-0.5 shrink-0 text-accent" />
            <span className="text-muted">{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

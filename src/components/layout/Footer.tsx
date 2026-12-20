import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { footerNav, site } from "@/content/site";
import { services } from "@/content/services";
import { CookieSettingsButton } from "@/components/layout/CookieConsent";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-bg="inverse" className="relative overflow-hidden pt-24 pb-10">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo size={34} />
            <p className="text-muted mt-6 max-w-sm leading-relaxed">{site.shortDescription}</p>
            <div className="mt-8 space-y-2 text-sm">
              <a href={`mailto:${site.contact.email}`} className="u-link block text-[color:var(--fg)]">
                {site.contact.email}
              </a>
              {site.contact.phone && (
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="u-link block">
                  {site.contact.phone}
                </a>
              )}
              {site.contact.location && <p className="text-muted">{site.contact.location}</p>}
            </div>
          </div>

          <FooterCol title="Company" links={footerNav.company} />
          <FooterCol
            title="Services"
            links={services.slice(0, 7).map((s) => ({ label: s.title, href: `/services/${s.slug}` }))}
            wide
          />
          <FooterCol title="Explore" links={footerNav.explore} />

          <div className="lg:col-span-2">
            <h2 className="eyebrow mb-5">Social</h2>
            <ul className="space-y-3 text-sm">
              {site.socials.map((s) =>
                s.href ? (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="u-link text-muted hover:text-[color:var(--fg)]">
                      {s.label}
                    </a>
                  </li>
                ) : (
                  <li key={s.label} className="text-faint flex items-center gap-2">
                    {s.label}
                    <span className="rounded-full border border-current px-1.5 text-[0.6rem] tracking-wider uppercase">Soon</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="display accent-gradient-text pointer-events-none mt-20 text-center text-[clamp(4rem,19vw,17rem)] leading-[0.8] tracking-[0.04em] select-none"
        >
          ELIANO
        </div>

        <div className="hairline text-faint mt-10 flex flex-col gap-4 border-t pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="u-link hover:text-[color:var(--fg)]">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, wide }: { title: string; links: { label: string; href: string }[]; wide?: boolean }) {
  return (
    <div className={wide ? "lg:col-span-2" : "lg:col-span-2"}>
      <h2 className="eyebrow mb-5">{title}</h2>
      <ul className="space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="u-link text-muted hover:text-[color:var(--fg)]">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

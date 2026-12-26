import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { LogoIcon } from "@/components/brand/Logo";

export function PageHero({
  eyebrow,
  title,
  description,
  highlight,
  crumbs = [],
  children,
  bg = "inverse",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  highlight?: string[];
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  bg?: "inverse" | "sky" | "paper";
}) {
  return (
    <section data-bg={bg} className="grain relative overflow-hidden pt-40 pb-20 md:pt-52 md:pb-28">
      {/* atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="aurora absolute -top-40 right-[-10%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(23,71,255,0.5),transparent_65%)] blur-2xl" />
        <div className="aurora absolute top-[20%] right-[18%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(34,231,255,0.24),transparent_65%)] blur-2xl [animation-delay:-4s]" />
        <div className="aurora absolute bottom-[-30%] left-[-15%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.3),transparent_65%)] blur-2xl [animation-delay:-6s]" />
        <div className="absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--fg)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--fg)_5%,transparent)_1px,transparent_1px)] [background-size:12.5%_100%,100%_4.5rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Parallax speed={0.6} className="absolute top-1/3 right-[6%] hidden opacity-[0.1] lg:block">
          <LogoIcon size={360} />
        </Parallax>
      </div>

      <div className="container-x relative">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="text-faint mb-8 flex flex-wrap items-center gap-1.5 text-sm">
            <Link href="/" className="u-link hover:text-[color:var(--fg)]">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="inline-flex items-center gap-1.5">
                <ChevronRight size={14} />
                {c.href ? (
                  <Link href={c.href} className="u-link hover:text-[color:var(--fg)]">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-muted">
                    {c.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        <Reveal variant="fade">
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-[color:var(--accent)]" />
            {eyebrow}
          </p>
        </Reveal>
        <SplitText
          as="h1"
          trigger="load"
          delay={0.15}
          text={title}
          highlight={highlight}
          className="display max-w-6xl text-[clamp(2.75rem,8vw,7.5rem)]"
        />
        {description && (
          <Reveal delay={0.4}>
            <p className="text-muted mt-8 max-w-2xl text-lg leading-relaxed md:text-xl">{description}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.55} className="mt-10">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}

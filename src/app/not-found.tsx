import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LogoIcon } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <section data-bg="inverse" className="grain relative grid min-h-[100svh] place-items-center overflow-hidden px-5 pt-32 pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center opacity-[0.06]">
        <LogoIcon size={720} className="spin-slow" />
      </div>
      <div className="relative text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display accent-gradient-text mt-6 text-[clamp(6rem,22vw,16rem)] leading-none">404</h1>
        <p className="display mt-4 text-3xl md:text-4xl">This page drifted out of orbit.</p>
        <p className="text-muted mx-auto mt-4 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="ghost">
            Contact us
          </Button>
        </div>
        <nav aria-label="Popular pages" className="text-muted mt-10 flex flex-wrap justify-center gap-6 text-sm">
          {[
            ["Services", "/services"],
            ["Work", "/work"],
            ["Insights", "/insights"],
            ["About", "/about"],
          ].map(([l, h]) => (
            <Link key={h} href={h} className="u-link">
              {l}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

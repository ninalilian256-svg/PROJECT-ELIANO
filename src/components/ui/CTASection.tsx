import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { LogoIcon } from "@/components/brand/Logo";
import { Parallax } from "@/components/motion/Parallax";

export function CTASection({
  title = "Have an idea\nworth building?",
  text = "Tell us where you want to go. We'll help you work out the smartest way to get there — no obligation, no jargon.",
  button = "Let's Talk About Your Project",
  href = "/contact",
}: {
  title?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section data-bg="accent" className="relative overflow-hidden py-28 md:py-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Parallax speed={0.5} className="absolute -right-24 -bottom-24 opacity-[0.12]">
          <LogoIcon size={560} tone="dark" className="spin-slow" />
        </Parallax>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.35),transparent_55%)]" />
      </div>
      <div className="container-x relative">
        <p className="eyebrow mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-forest" />
          Start a project
        </p>
        <SplitText text={title} className="display max-w-5xl text-[clamp(3rem,9vw,8.5rem)]" />
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal delay={0.2}>
            <p className="max-w-xl text-lg leading-relaxed text-forest/75">{text}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button href={href} variant="dark">
              {button}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

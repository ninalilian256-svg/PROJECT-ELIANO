import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Placeholder } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WorkGallery } from "@/components/sections/WorkGallery";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore the kind of websites, web apps, mobile apps and platforms ELIANO designs and builds.",
};

export default function WorkPage() {
  const featured = projects.find((p) => p.featured)!;
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={"Work that\nspeaks quietly."}
        highlight={["quietly."]}
        description="A selection of concepts demonstrating our approach to strategy, design and engineering."
        crumbs={[{ label: "Work" }]}
      >
        <div className="surface max-w-2xl rounded-2xl p-5">
          <Placeholder>Demonstration portfolio</Placeholder>
          <p className="text-muted mt-3 text-sm leading-relaxed">
            The projects on this page are illustrative concepts — not real client engagements. They show the kinds of problems we solve and
            will be replaced with authorised ELIANO case studies. No client names or results are implied.
          </p>
        </div>
      </PageHero>

      <Section bg="sky" tight>
        <div className="container-x">
          <p className="eyebrow mb-8">Featured</p>
          <Reveal variant="clip">
            <ProjectCard project={featured} large />
          </Reveal>
        </div>
      </Section>

      <Section bg="inverse">
        <div className="container-x">
          <h2 className="display mb-12 text-[clamp(2rem,4vw,3.5rem)]">All projects</h2>
          <WorkGallery projects={projects} />
        </div>
      </Section>

      <CTASection title={"Your project\ncould be next."} button="Start a Project" />
    </>
  );
}

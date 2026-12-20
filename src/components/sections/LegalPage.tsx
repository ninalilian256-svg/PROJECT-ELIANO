import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

/**
 * Shared legal page layout. Content is a DRAFT TEMPLATE and has not been
 * reviewed by a lawyer — the notice below is shown until `reviewed` is true.
 */
export function LegalPage({
  title,
  label,
  updated,
  reviewed = false,
  children,
}: {
  title: string;
  label: string;
  updated: string;
  reviewed?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={[{ label }]} description={`Last updated: ${updated}`} />
      <Section bg="paper">
        <div className="container-x">
          {!reviewed && (
            <div role="note" className="mx-auto mb-12 flex max-w-3xl gap-4 rounded-2xl border border-dashed border-[color:var(--accent)] p-5">
              <AlertTriangle className="text-accent mt-0.5 shrink-0" size={20} />
              <p className="text-muted text-sm leading-relaxed">
                <strong className="text-[color:var(--fg)]">Draft template.</strong> This document is editable placeholder content provided
                for structure only. It has not been reviewed or approved by legal counsel and must be adapted to ELIANO&apos;s actual
                practices and applicable law before being relied upon.
              </p>
            </div>
          )}
          <article className="prose-eliano mx-auto max-w-3xl">{children}</article>
        </div>
      </Section>
    </>
  );
}

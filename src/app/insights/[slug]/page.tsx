import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { TableOfContents, ShareButtons } from "@/components/sections/ArticleTools";
import { PostCard } from "@/components/sections/InsightsList";
import { formatDate } from "@/lib/format";
import { posts, getPost } from "@/content/posts";
import { site } from "@/content/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { type: "article", title: p.title, description: p.excerpt, images: [p.image], publishedTime: p.date, authors: [p.author] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: site.name },
    image: `${site.url}${post.image}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section data-bg="inverse" className="pt-40 pb-14 md:pt-48">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="text-faint mb-8 flex flex-wrap items-center gap-1.5 text-sm">
            <Link href="/" className="u-link">Home</Link>
            <ChevronRight size={14} />
            <Link href="/insights" className="u-link">Insights</Link>
            <ChevronRight size={14} />
            <span className="text-muted">{post.category}</span>
          </nav>
          <p className="eyebrow mb-6">{post.category}</p>
          <SplitText as="h1" trigger="load" text={post.title} className="display max-w-5xl text-[clamp(2.25rem,5.5vw,5rem)]" />
          <Reveal delay={0.3} className="text-muted mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span>
              By <span className="text-[color:var(--fg)]">{post.author}</span>
            </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readTime}</span>
          </Reveal>
        </div>
      </section>

      <section data-bg="inverse" className="pb-10">
        <div className="container-x">
          <Reveal variant="clip">
            <div className="brand-duotone relative aspect-[21/9] overflow-hidden rounded-[2.5rem]">
              <Image src={post.image} alt="" fill priority sizes="100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <Section bg="paper">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="space-y-10 lg:sticky lg:top-32">
              <TableOfContents items={post.sections.map((s) => ({ id: s.id, heading: s.heading }))} />
              <ShareButtons title={post.title} path={`/insights/${post.slug}`} />
            </div>
          </aside>
          <article className="prose-eliano max-w-3xl lg:col-span-8 lg:col-start-5">
            <p className="!text-xl !leading-relaxed">{post.excerpt}</p>
            {post.sections.map((s) => (
              <section key={s.id}>
                <h2 id={s.id} className="scroll-mt-32">
                  {s.heading}
                </h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <div className="hairline mt-14 border-t pt-8">
              <p className="text-faint !text-sm">
                Written by the {post.author}. Have a question about this topic? <Link href="/contact">Get in touch</Link>.
              </p>
            </div>
          </article>
        </div>
      </Section>

      <Section bg="sky">
        <div className="container-x">
          <p className="eyebrow mb-10">Related insights</p>
          <Reveal variant="alternate" className="grid gap-x-8 gap-y-12 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </>
  );
}

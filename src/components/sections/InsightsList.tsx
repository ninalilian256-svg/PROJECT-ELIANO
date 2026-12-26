"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { postCategories, type Post } from "@/content/posts";
import { formatDate } from "@/lib/format";


export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/insights/${post.slug}`} className="group block">
      <div className="brand-duotone relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
        <Image
          src={post.image}
          alt=""
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 z-10 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-cyan backdrop-blur">{post.category}</span>
      </div>
      <p className="text-faint mt-5 text-sm">
        {formatDate(post.date)} · {post.readTime}
      </p>
      <h3 className="display mt-2 text-2xl leading-tight transition-colors group-hover:text-[color:var(--accent)]">{post.title}</h3>
      <p className="text-muted mt-3 line-clamp-2 leading-relaxed">{post.excerpt}</p>
    </Link>
  );
}

export function InsightsList({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return posts.filter(
      (p) => (cat === "All" || p.category === cat) && (!t || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(t)),
    );
  }, [posts, cat, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Article categories" className="flex flex-wrap gap-2">
          {postCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${cat === c ? "bg-cyan text-ink" : "surface hover:border-[color:var(--accent)]"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="surface flex items-center gap-3 rounded-full px-5 py-3 md:w-80">
          <Search size={16} className="text-faint" />
          <span className="sr-only">Search articles</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search insights…"
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
      </div>
      <p className="text-faint mt-6 text-sm" aria-live="polite">
        {list.length} {list.length === 1 ? "article" : "articles"}
      </p>
      <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
      {list.length === 0 && <p className="text-muted mt-6">No articles found. Try a different search or category.</p>}
    </div>
  );
}

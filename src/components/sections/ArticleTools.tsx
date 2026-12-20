"use client";
import { useEffect, useState } from "react";
import { Check, Link2, Mail } from "lucide-react";

const Linkedin = ({ size }: { size: number }) => (
  <span aria-hidden style={{ fontSize: size * 0.8 }} className="font-semibold leading-none">in</span>
);
const Twitter = ({ size }: { size: number }) => (
  <span aria-hidden style={{ fontSize: size }} className="font-semibold leading-none">𝕏</span>
);

export function TableOfContents({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Table of contents">
      <p className="eyebrow mb-4">Contents</p>
      <ol className="hairline space-y-1 border-l">
        {items.map((i, n) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className={`-ml-px block border-l py-1.5 pl-4 text-sm transition-colors ${active === i.id ? "border-[color:var(--accent)] text-[color:var(--fg)]" : "text-muted border-transparent hover:text-[color:var(--fg)]"}`}
            >
              <span className="text-faint mr-2 tabular-nums">{String(n + 1).padStart(2, "0")}</span>
              {i.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ShareButtons({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(path);
  useEffect(() => setUrl(window.location.origin + path), [path]);
  const enc = encodeURIComponent;
  const links = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`, Icon: Linkedin },
    { label: "Share on X", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`, Icon: Twitter },
    { label: "Share by email", href: `mailto:?subject=${enc(title)}&body=${enc(url)}`, Icon: Mail },
  ];
  return (
    <div>
      <p className="eyebrow mb-4">Share</p>
      <div className="flex gap-2">
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="surface grid h-10 w-10 place-items-center rounded-full transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
          >
            <Icon size={16} />
          </a>
        ))}
        <button
          aria-label="Copy link"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            } catch {
              /* clipboard unavailable */
            }
          }}
          className="surface grid h-10 w-10 place-items-center rounded-full transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
        >
          {copied ? <Check size={16} /> : <Link2 size={16} />}
        </button>
      </div>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();
  const staticPaths = ["", "/about", "/services", "/solutions", "/industries", "/work", "/process", "/technology", "/starter-kits", "/insights", "/contact", "/faq", "/careers", "/privacy", "/cookies", "/terms"];
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
    ...industries.map((i) => ({ url: `${base}/industries/${i.slug}`, lastModified: now, priority: 0.6 })),
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}`, lastModified: now, priority: 0.5 })),
    ...posts.map((p) => ({ url: `${base}/insights/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 })),
  ];
}

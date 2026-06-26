import type { MetadataRoute } from "next";
import { blogPosts, serviceAreas, services, site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["", "/gallery", "/reviews", "/quote", "/blog", "/contact", ...services.map(s=>`/services/${s.slug}`), ...serviceAreas.map(a=>`/service-areas/${a.slug}`), ...blogPosts.map(p=>`/blog/${p.slug}`)].map(path => ({ url: `${site.domain}${path}`, lastModified: now, changeFrequency: "weekly" as const, priority: path === "" ? 1 : .8 }));
}

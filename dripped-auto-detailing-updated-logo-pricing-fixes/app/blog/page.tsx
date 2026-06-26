import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { blogPosts, site } from "@/lib/site";

export const metadata = meta(
  "Auto Detailing Blog Las Vegas | Dripped Auto Detailing",
  "Las Vegas auto detailing tips about ceramic coatings, maintenance, UV protection, interior care, and keeping vehicles clean in the desert.",
  "/blog",
  ["Las Vegas detailing tips", "ceramic coating blog"],
);

export default function Blog() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: site.domain }, { name: "Blog", url: `${site.domain}/blog` }])} />
      <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Blog</p>
      <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Detailing tips for Las Vegas drivers.</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Useful guides for keeping your vehicle clean, protected, and easier to maintain in desert conditions.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Link className="glass rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-sky-300/60" href={`/blog/${post.slug}`} key={post.slug}>
            <p className="text-sm font-black uppercase tracking-[.18em] text-sky-300">Guide</p>
            <h2 className="mt-4 text-2xl font-black text-white">{post.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

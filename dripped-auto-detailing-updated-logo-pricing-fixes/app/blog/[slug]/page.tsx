import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { blogPosts, site } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return meta(`${post.title} | Dripped Auto Detailing`, post.excerpt, `/blog/${post.slug}`, [post.title, "Las Vegas detailing guide"]);
}

export default async function Post({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: site.domain },
        { name: "Blog", url: `${site.domain}/blog` },
        { name: post.title, url: `${site.domain}/blog/${post.slug}` },
      ])} />
      <article>
        <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Detailing Guide</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-white md:text-6xl">{post.title}</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">{post.excerpt}</p>
        <div className="prose-content mt-10 whitespace-pre-line text-lg leading-9 text-slate-300">{post.body}</div>
      </article>
      <div className="mt-12 flex flex-col gap-3 sm:flex-row">
        <Link href="/quote" className="rounded-full bg-sky-400 px-7 py-4 text-center font-black text-slate-950">Get Quote</Link>
        <Link href="/blog" className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white">Back to Blog</Link>
      </div>
    </main>
  );
}

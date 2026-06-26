import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { ReviewGrid } from "@/components/ReviewGrid";
import { Section } from "@/components/Section";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta(
  "Google Reviews | Dripped Auto Detailing Las Vegas",
  "Google review screenshots, featured 5-star feedback, rating preview, and Google Business profile link for Dripped Auto Detailing in Las Vegas.",
  "/reviews",
  ["Dripped Auto Detailing reviews", "Google reviews Las Vegas detailing"],
);

export default function ReviewsPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: site.domain }, { name: "Reviews", url: `${site.domain}/reviews` }])} />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Reviews</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Google reviews from Dripped clients.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Featured screenshots from customers who booked Dripped Auto Detailing for mobile service in Las Vegas.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.googleBusinessUrl} target="_blank" rel="noreferrer" className="rounded-full bg-sky-400 px-7 py-4 text-center font-black text-slate-950">View Google Business Profile</a>
          <Link href="/quote" className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white">Get Quote</Link>
        </div>
      </section>
      <Section eyebrow="Rating Preview" title={`${site.rating} star featured review screenshots.`} subtitle={`${site.reviewCount} Google review screenshots are included in this build, with real customer names, comments, and owner replies shown in the images.`}>
        <ReviewGrid />
      </Section>
    </main>
  );
}

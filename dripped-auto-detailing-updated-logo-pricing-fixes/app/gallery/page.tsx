import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta(
  "Auto Detailing Gallery Las Vegas | Dripped Auto Detailing",
  "Real Dripped Auto Detailing photos with lazy loading, categories, and lightbox. View exterior details, premium details, exotics, trucks, SUVs, and before/after work.",
  "/gallery",
  ["auto detailing gallery Las Vegas", "mobile detailing photos"],
);

export default function GalleryPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: site.domain }, { name: "Gallery", url: `${site.domain}/gallery` }])} />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Gallery</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Real work. Real vehicles. Real shine.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Browse Dripped Auto Detailing results by category, then tap any image to open the lightbox.</p>
      </section>
      <Section title="Detailing gallery" subtitle="Photos are optimized for fast loading and organized by category.">
        <GalleryGrid />
      </Section>
    </main>
  );
}

import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PricingTable } from "@/components/PricingTable";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Section } from "@/components/Section";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = meta(
  "Auto Detailing Quote Calculator Las Vegas | Dripped Auto Detailing",
  "Estimate your Las Vegas mobile detailing service with vehicle type, package, add-ons, and an instant text-ready quote.",
  "/quote",
  ["auto detailing quote Las Vegas", "mobile detailing pricing Las Vegas"],
);

export default function QuotePage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: site.domain }, { name: "Quote", url: `${site.domain}/quote` }])} />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Instant Quote</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Build your mobile detailing quote.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Choose vehicle type, package, and add-ons. The calculator creates an estimated total you can text directly to Dripped Auto Detailing.</p>
      </section>
      <Section title="Quote calculator" subtitle="Estimates are starting prices. Final quote is confirmed after reviewing your vehicle, location, and requested work.">
        <QuoteCalculator />
      </Section>
      <Section eyebrow="Pricing" title="Package pricing reference.">
        <PricingTable />
        <p className="mt-5 text-sm leading-7 text-slate-400">Need boat detailing, paint correction, or a special request? <Link href="/contact" className="font-bold text-sky-300">Contact us</Link> and we will confirm the best quote.</p>
      </Section>
    </main>
  );
}

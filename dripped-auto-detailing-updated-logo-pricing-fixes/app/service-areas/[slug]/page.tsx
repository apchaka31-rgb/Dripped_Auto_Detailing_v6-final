import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { PricingTable } from "@/components/PricingTable";
import { Section } from "@/components/Section";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { faqs, serviceAreas, services, site } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const area = serviceAreas.find((item) => item.slug === slug);
  if (!area) return {};
  return meta(
    `Mobile Detailing ${area.name}, NV | Dripped Auto Detailing`,
    `Premium mobile auto detailing serving ${area.name}, Nevada. Interior detailing, exterior detailing, ceramic coatings, maintenance plans, and instant quotes.`,
    `/service-areas/${area.slug}`,
    [`mobile detailing ${area.name}`, `car detailing ${area.name}`],
  );
}

export default async function AreaPage({ params }: PageProps) {
  const { slug } = await params;
  const area = serviceAreas.find((item) => item.slug === slug);
  if (!area) notFound();

  return (
    <main>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: site.domain },
        { name: area.name, url: `${site.domain}/service-areas/${area.slug}` },
      ])} />

      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_18%,rgba(56,189,248,.23),transparent_34%)]" />
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Service Area</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Mobile Detailing in {area.name}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{area.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/quote" className="rounded-full bg-sky-400 px-7 py-4 text-center font-black text-slate-950">Get Quote</Link>
            <a href={site.phoneHref} className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white">Call/Text {site.phone}</a>
          </div>
        </div>
      </section>

      <Section eyebrow="Services" title={`Detailing services available in ${area.name}.`} subtitle="Choose from exterior details, interior and exterior packages, ceramic coatings, recurring maintenance, boat detailing, and add-ons.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link className="glass rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-sky-300/60" href={`/services/${service.slug}`} key={service.slug}>
              <p className="text-xs font-black uppercase tracking-[.16em] text-sky-300">{service.eyebrow}</p>
              <h2 className="mt-3 text-xl font-black text-white">{service.name}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{service.shortDescription}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Pricing" title={`${area.name} mobile detailing pricing.`} subtitle="Transparent prices by vehicle size with instant quote support.">
        <PricingTable />
      </Section>

      <Section eyebrow="Map" title={`Serving ${area.name} and nearby Las Vegas areas.`}>
        <MapEmbed />
      </Section>

      <Section eyebrow="Local FAQ" title={`Questions about mobile detailing in ${area.name}.`}>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.slice(0, 4).map((faq) => (
            <div key={faq.q} className="glass rounded-[2rem] p-6">
              <h3 className="font-black text-white">{faq.q}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

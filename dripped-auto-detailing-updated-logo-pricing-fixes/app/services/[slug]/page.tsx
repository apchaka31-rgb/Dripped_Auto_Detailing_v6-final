import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Section } from "@/components/Section";
import { breadcrumbSchema, meta, serviceSchema } from "@/lib/seo";
import { addOns, boatClasses, boatPackages, ceramicPackages, maintenancePlans, services, site, vehicleTypes } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return meta(service.seoTitle, service.seoDescription, `/services/${service.slug}`, [service.name, `${service.name} Las Vegas`]);
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", url: site.domain },
        { name: "Services", url: `${site.domain}/services/${service.slug}` },
        { name: service.name, url: `${site.domain}/services/${service.slug}` },
      ])} />
      <JsonLd data={serviceSchema(service.slug)} />

      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_18%,rgba(56,189,248,.23),transparent_32%)]" />
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">{service.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">{service.name} in Las Vegas</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{service.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/quote" className="rounded-full bg-sky-400 px-7 py-4 text-center font-black text-slate-950">Get Instant Quote</Link>
            <a href={site.phoneHref} className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white">Call/Text {site.phone}</a>
          </div>
        </div>
      </section>

      <Section eyebrow="Pricing" title={`${service.name} pricing.`} subtitle={service.priceNote ?? "Pricing starts by vehicle type. Final pricing may change based on condition, size, stains, pet hair, oxidation, or add-ons."}>
        {service.slug === "boat-detailing" ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {boatPackages.map((pkg) => (
              <article key={pkg.name} className="glass rounded-[2rem] p-6">
                <h3 className="text-xl font-black text-white">{pkg.name}</h3>
                <p className="mt-4 text-4xl font-black text-white">${pkg.price}<span className="text-lg text-slate-400">{pkg.unit}</span></p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-400">
                  {pkg.includes.map((item) => <li key={item}>• {item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        ) : service.slug === "maintenance-plans" ? (
          <div className="grid gap-5 md:grid-cols-2">
            {maintenancePlans.map((plan) => (
              <article key={plan.name} className="glass rounded-[2rem] p-6">
                <p className="text-sm font-black uppercase tracking-[.18em] text-sky-300">{plan.cadence}</p>
                <h3 className="mt-3 text-2xl font-black text-white">{plan.name}</h3>
                <p className="mt-4 text-5xl font-black text-white">${plan.price}</p>
                <p className="mt-4 leading-7 text-slate-400">{plan.note}</p>
              </article>
            ))}
          </div>
        ) : service.slug === "ceramic-coatings" ? (
          <div className="grid gap-5 md:grid-cols-2">
            {ceramicPackages.map((pkg) => (
              <article key={pkg.name} className="glass rounded-[2rem] p-6">
                <h3 className="text-2xl font-black text-white">{pkg.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{pkg.description}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    <p className="text-sm font-black uppercase tracking-[.14em] text-slate-400">Sedan / Coupe</p>
                    <p className="mt-2 text-4xl font-black text-white">${pkg.prices.sedan}</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    <p className="text-sm font-black uppercase tracking-[.14em] text-slate-400">SUV / Truck</p>
                    <p className="mt-2 text-4xl font-black text-white">${pkg.prices.midSuv}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : service.slug === "add-ons" ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {addOns.map((item) => (
              <article key={item.id} className="glass rounded-[2rem] p-6">
                <p className="text-sm font-black uppercase tracking-[.16em] text-sky-300">Add-on</p>
                <h3 className="mt-3 text-2xl font-black text-white">{item.name}</h3>
                <p className="mt-4 text-xl font-black text-white">{item.displayPrice}</p>
                <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {vehicleTypes.map((vehicle) => (
              <div className="glass rounded-[2rem] p-6" key={vehicle.id}>
                <p className="text-sm font-black uppercase tracking-[.16em] text-slate-400">{vehicle.label}</p>
                <p className="mt-3 text-5xl font-black text-white">${service.prices[vehicle.id]}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{vehicle.description}</p>
              </div>
            ))}
          </div>
        )}
      </Section>

      {service.slug === "boat-detailing" ? (
        <Section eyebrow="Boat Classes" title="Boat sizes we price for." subtitle="Final boat quote depends on length, condition, oxidation, upholstery, carpet, and requested protection.">
          <div className="grid gap-4 md:grid-cols-3">
            {boatClasses.map((boatClass) => (
              <div key={boatClass.name} className="glass rounded-[2rem] p-6">
                <h3 className="text-2xl font-black text-white">{boatClass.name}</h3>
                <p className="mt-3 text-lg font-bold text-sky-300">{boatClass.range}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section eyebrow="Includes" title={`What is included with ${service.name}.`} subtitle={`Best for: ${service.bestFor} Typical time: ${service.duration}.`}>
        <div className="grid gap-4 md:grid-cols-2">
          {service.includes.map((item) => (
            <div key={item} className="glass rounded-2xl p-5 text-sm font-bold leading-6 text-slate-200">
              <span className="mr-3 text-sky-300">✦</span>{item}
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Process" title="A cleaner process from start to finish.">
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {service.process.map((step, index) => (
            <div key={step} className="glass rounded-[2rem] p-5">
              <p className="text-sm font-black text-sky-300">0{index + 1}</p>
              <p className="mt-3 font-black text-white">{step}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Quote" title={`Estimate ${service.name}.`} subtitle="Use the calculator to pick your vehicle type, package, and add-ons, then send the quote by text.">
        <QuoteCalculator />
      </Section>

      <Section eyebrow="Book" title="Lock in your detail." subtitle="Text or call Dripped Auto Detailing to confirm availability and final pricing.">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="rounded-full bg-sky-400 px-7 py-4 text-center font-black text-slate-950">Request Booking</Link>
          <a href={site.phoneHref} className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white">Call/Text {site.phone}</a>
        </div>
      </Section>
    </main>
  );
}

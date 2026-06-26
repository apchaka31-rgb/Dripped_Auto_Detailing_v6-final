import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { PricingTable } from "@/components/PricingTable";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { ReviewGrid } from "@/components/ReviewGrid";
import { Section } from "@/components/Section";
import { faqSchema, localBusinessSchema, meta, websiteSchema } from "@/lib/seo";
import { faqs, serviceAreas, services, site, whyChooseUs } from "@/lib/site";

export const metadata = meta(
  "Dripped Auto Detailing | Premium Mobile Detailing Las Vegas",
  "Premium mobile auto detailing in Las Vegas, NV. Interior, exterior, ceramic coatings, maintenance plans, boat detailing, gallery, reviews, and instant quotes.",
  "/",
  ["Dripped Auto Detailing", "mobile car detailing Las Vegas", "Las Vegas ceramic coating"],
);

const featuredServices = services.filter((service) => service.slug !== "add-ons");

export default function Home() {
  return (
    <main>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={faqSchema(faqs)} />

      <section className="relative isolate overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_12%,rgba(56,189,248,.28),transparent_34%),radial-gradient(circle_at_82%_18%,rgba(14,165,233,.16),transparent_34%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
        <div className="mx-auto mb-8 max-w-7xl reveal">
          <div className="overflow-hidden rounded-[2rem] border border-sky-300/20 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-4 shadow-[0_0_50px_rgba(56,189,248,.08)] md:p-6">
            <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
              <div className="flex items-center gap-4">
                <Image src="/brand/dripped-logo.png" alt="Dripped Auto Detailing logo" width={260} height={120} priority className="h-20 w-auto object-contain" />
                <div className="hidden md:block">
                  <p className="text-sm font-black uppercase tracking-[.18em] text-sky-300">Luxury mobile detailing</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">Premium service, real results, and a cleaner process built for Vegas vehicles.</p>
                </div>
              </div>
              <Link href="/quote" className="rounded-full bg-sky-400 px-6 py-3 text-center font-black text-slate-950 transition hover:bg-sky-300">
                Book Your Detail
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="reveal">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-2 text-sm font-black uppercase tracking-[.2em] text-sky-300">
              Las Vegas Mobile Detailing
            </div>
            <h1 className="max-w-5xl text-5xl font-black tracking-tight text-white md:text-7xl lg:text-8xl">
              <span className="luxury-gradient">Premium Detailing</span> with Quality and Precision that come to you.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Fully mobile interior and exterior detailing, ceramic coatings, maintenance plans, boat detailing, and paint protection for Las Vegas vehicles that deserve to look expensive.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/quote" className="rounded-full bg-sky-400 px-8 py-4 text-center font-black text-slate-950 shadow-[0_0_45px_rgba(56,189,248,.28)] transition hover:bg-sky-300">
                Get an Instant Quote
              </Link>
              <Link href="/gallery" className="rounded-full border border-white/15 px-8 py-4 text-center font-black text-white transition hover:border-sky-300">
                View Real Work
              </Link>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3 text-center">
              {[
                ["5★", "Google reviews"],
                ["5+", "years experience"],
                ["100%", "mobile service"],
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-3xl p-4">
                  <p className="text-2xl font-black text-white">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[.13em] text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative reveal lg:pl-8">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-sky-400/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900 shadow-2xl shadow-black/40">
              <Image src="/gallery/07-porsche-gt3-rs-showroom-detail.webp" alt="Porsche GT3 RS after luxury detailing" width={900} height={1100} priority className="h-[560px] w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent p-6">
                <p className="text-sm font-black uppercase tracking-[.18em] text-sky-300">Luxury finish</p>
                <p className="mt-2 text-2xl font-black text-white">Exotics, trucks, SUVs, daily drivers, and boats.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Services" title="Premium detailing services built for Las Vegas." subtitle="Choose a quick exterior refresh, full interior and exterior package, long-term ceramic protection, recurring maintenance, or boat detailing by the foot.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => (
            <Link href={`/services/${service.slug}`} key={service.slug} className="glass group rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-sky-300/60">
              <p className="text-xs font-black uppercase tracking-[.18em] text-sky-300">{service.eyebrow}</p>
              <h3 className="mt-4 text-2xl font-black text-white">{service.name}</h3>
              <p className="mt-4 min-h-20 text-sm leading-6 text-slate-400">{service.shortDescription}</p>
              <p className="mt-5 text-sm font-black text-sky-300">Starting at ${Math.min(...Object.values(service.prices))}{service.slug === "boat-detailing" ? "/ft" : ""}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Pricing" title="Clear package pricing before you book." subtitle="Pricing is simple, transparent, and built around vehicle size. Final quotes may adjust for condition, pet hair, heavy stains, oxidation, or special requests.">
        <PricingTable />
      </Section>

      <Section eyebrow="Quote Calculator" title="Estimate your detail in seconds." subtitle="Pick your vehicle type, package, add-ons, and send the quote by text. No detective work. No spreadsheet drama.">
        <QuoteCalculator />
      </Section>

      <Section eyebrow="Gallery" title="Real Dripped results." subtitle="Browse real photos from exterior details, premium details, engine bay cleaning, exotics, trucks, SUVs, and finished results.">
        <GalleryGrid limit={6} showFilters={false} />
        <div className="mt-8 text-center">
          <Link href="/gallery" className="rounded-full border border-white/15 px-7 py-4 font-black text-white transition hover:border-sky-300">Open Full Gallery</Link>
        </div>
      </Section>

      <Section eyebrow="Before / After" title="The difference is not subtle." subtitle="Foam, safe contact washing, deep cleaning, and final finish work bring the vehicle back to life.">
        <BeforeAfter limit={3} />
      </Section>

      <Section eyebrow="Why Choose Us" title="Mobile convenience, premium execution." subtitle="Built for people who want the vehicle clean, protected, and handled correctly without giving up half a day.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="glass rounded-[2rem] p-6">
              <h3 className="text-xl font-black text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Reviews" title="Google reviews preview." subtitle="Real customer screenshots from Las Vegas clients who booked Dripped Auto Detailing.">
        <div className="mb-7 flex flex-col gap-4 rounded-[2rem] border border-sky-300/20 bg-sky-400/10 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-4xl font-black text-white">{site.rating} ★</p>
            <p className="mt-2 text-sm font-bold text-slate-300">Featured Google review screenshots • {site.reviewCount} reviews shown</p>
          </div>
          <Link href="/reviews" className="rounded-full bg-white px-6 py-3 text-center font-black text-slate-950">See Reviews</Link>
        </div>
        <ReviewGrid limit={3} />
      </Section>

      <Section eyebrow="Service Areas" title="Mobile detailing across the Las Vegas valley." subtitle="We come to you in Las Vegas, Summerlin, Centennial Hills, North Las Vegas, Aliante, Henderson, and nearby areas depending on availability.">
        <div className="grid gap-4 md:grid-cols-3">
          {serviceAreas.map((area) => (
            <Link key={area.slug} href={`/service-areas/${area.slug}`} className="glass rounded-[2rem] p-6 transition hover:-translate-y-1 hover:border-sky-300/60">
              <h3 className="text-xl font-black text-white">{area.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{area.description}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Map" title="Book where your vehicle already is." subtitle="At home, work, apartment communities, offices, and approved service locations around Las Vegas.">
        <MapEmbed />
      </Section>

      <Section eyebrow="FAQ" title="Common questions before booking.">
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.slice(0, 6).map((faq) => (
            <div className="glass rounded-[2rem] p-6" key={faq.q}>
              <h3 className="font-black text-white">{faq.q}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="px-4 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-sky-300/20 bg-gradient-to-br from-sky-400 to-sky-600 p-8 text-slate-950 md:p-12">
          <p className="text-sm font-black uppercase tracking-[.24em]">Ready to get dripped?</p>
          <div className="mt-4 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <h2 className="max-w-3xl text-4xl font-black tracking-tight md:text-6xl">Book premium mobile detailing in Las Vegas today.</h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/quote" className="rounded-full bg-slate-950 px-7 py-4 text-center font-black text-white">Get Quote</Link>
              <a href={site.phoneHref} className="rounded-full bg-white px-7 py-4 text-center font-black text-slate-950">Call/Text</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

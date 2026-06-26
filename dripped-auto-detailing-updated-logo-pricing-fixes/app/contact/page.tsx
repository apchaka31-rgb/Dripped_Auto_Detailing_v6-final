import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { Section } from "@/components/Section";
import { breadcrumbSchema, meta } from "@/lib/seo";
import { serviceAreas, site } from "@/lib/site";

export const metadata = meta(
  "Contact Dripped Auto Detailing | Book Mobile Detailing Las Vegas",
  "Book mobile auto detailing in Las Vegas. Contact Dripped Auto Detailing by phone, text, Instagram, Google Maps, or booking request form.",
  "/contact",
  ["book mobile detailing Las Vegas", "contact Dripped Auto Detailing"],
);

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: site.domain }, { name: "Contact", url: `${site.domain}/contact` }])} />
      <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">Book</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight text-white md:text-7xl">Book your mobile detail.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">Send a booking request, call, text, or DM us on Instagram. We will confirm availability, location, package, and final pricing.</p>
      </section>

      <Section title="Request a detail" subtitle="This form prepares a text message with your booking details so you can send it directly.">
        <div className="grid gap-6 lg:grid-cols-[1fr_.8fr]">
          <ContactForm />
          <aside className="grid gap-4">
            <div className="glass rounded-[2rem] p-6">
              <p className="text-sm font-black uppercase tracking-[.18em] text-sky-300">Contact</p>
              <h2 className="mt-3 text-2xl font-black text-white">Dripped Auto Detailing</h2>
              <a href={site.phoneHref} className="mt-5 block text-xl font-black text-sky-300">{site.phone}</a>
              <a href={site.instagram} target="_blank" rel="noreferrer" className="mt-3 block font-bold text-white">Instagram: @drippeddetailinglv</a>
              <a href={site.googleBusinessUrl} target="_blank" rel="noreferrer" className="mt-3 block font-bold text-white">Google Business Profile</a>
            </div>
            <div className="glass rounded-[2rem] p-6">
              <p className="text-sm font-black uppercase tracking-[.18em] text-sky-300">Service Areas</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <Link key={area.slug} href={`/service-areas/${area.slug}`} className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-slate-300 hover:border-sky-300 hover:text-white">{area.name}</Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section eyebrow="Map" title="Mobile detailing around Las Vegas.">
        <MapEmbed />
      </Section>
    </main>
  );
}

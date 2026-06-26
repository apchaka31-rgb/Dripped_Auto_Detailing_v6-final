import Link from "next/link";
import { serviceAreas, services, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-14 text-sm text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_.8fr_.8fr_1fr]">
        <div>
          <p className="text-2xl font-black text-white">{site.name}</p>
          <p className="mt-3 max-w-sm leading-7">Luxury mobile detailing for Las Vegas vehicles, boats, exotics, daily drivers, trucks, and protected paint.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={site.phoneHref} className="rounded-full bg-white px-5 py-2.5 font-black text-slate-950">Call/Text</a>
            <Link href="/quote" className="rounded-full border border-white/15 px-5 py-2.5 font-black text-white">Quote</Link>
          </div>
        </div>
        <div>
          <p className="mb-3 font-black uppercase tracking-[.18em] text-white">Services</p>
          {services.map((service) => (
            <Link className="block py-1.5 transition hover:text-white" key={service.slug} href={`/services/${service.slug}`}>
              {service.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="mb-3 font-black uppercase tracking-[.18em] text-white">Areas</p>
          {serviceAreas.map((area) => (
            <Link className="block py-1.5 transition hover:text-white" key={area.slug} href={`/service-areas/${area.slug}`}>
              {area.name}
            </Link>
          ))}
        </div>
        <div>
          <p className="mb-3 font-black uppercase tracking-[.18em] text-white">Contact</p>
          <p>Las Vegas, NV</p>
          <a href={site.phoneHref} className="mt-2 block transition hover:text-white">{site.phone}</a>
          {site.email ? <a href={`mailto:${site.email}`} className="mt-2 block transition hover:text-white">{site.email}</a> : null}
          <a href={site.instagram} className="mt-2 block transition hover:text-white" target="_blank" rel="noreferrer">Instagram</a>
          <a href={site.mapsUrl} className="mt-2 block transition hover:text-white" target="_blank" rel="noreferrer">Google Maps</a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Mobile auto detailing • Ceramic coatings • Las Vegas, Nevada</p>
      </div>
    </footer>
  );
}

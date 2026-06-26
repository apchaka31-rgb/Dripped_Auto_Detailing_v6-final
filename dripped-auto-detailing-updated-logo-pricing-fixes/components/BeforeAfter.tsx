import Image from "next/image";
import { beforeAfterImages } from "@/lib/media";

export function BeforeAfter({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? beforeAfterImages.slice(0, limit) : beforeAfterImages;
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {items.map((item) => (
        <article key={item.title} className="glass overflow-hidden rounded-[2rem] p-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem]">
              <Image src={item.before} alt={`${item.alt} before`} fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover" />
              <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-black uppercase tracking-[.14em] text-white">Before</span>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem]">
              <Image src={item.after} alt={`${item.alt} after`} fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover" />
              <span className="absolute left-3 top-3 rounded-full bg-sky-400 px-3 py-1 text-xs font-black uppercase tracking-[.14em] text-slate-950">After</span>
            </div>
          </div>
          <div className="p-4">
            <h3 className="text-xl font-black text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">Real process photos from Dripped Auto Detailing results.</p>
          </div>
        </article>
      ))}
    </div>
  );
}

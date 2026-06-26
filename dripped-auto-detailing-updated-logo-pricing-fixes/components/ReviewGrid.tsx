import Image from "next/image";
import { reviewScreenshots } from "@/lib/media";

export function ReviewGrid({ limit }: { limit?: number }) {
  const reviews = typeof limit === "number" ? reviewScreenshots.slice(0, limit) : reviewScreenshots;
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((review, index) => (
        <article key={review.src} className="glass overflow-hidden rounded-[2rem]">
          <div className="relative aspect-[4/5] bg-slate-950">
            <Image
              src={review.src}
              alt={review.alt}
              fill
              sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
              className="object-cover object-top"
              priority={index < 2 && !limit}
            />
          </div>
          <div className="p-5">
            <p className="text-sm font-black uppercase tracking-[.18em] text-amber-300">★★★★★</p>
            <h3 className="mt-2 font-black text-white">{review.customer}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">“{review.quote}”</p>
          </div>
        </article>
      ))}
    </div>
  );
}

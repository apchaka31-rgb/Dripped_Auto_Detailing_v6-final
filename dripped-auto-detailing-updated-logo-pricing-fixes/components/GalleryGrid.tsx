"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryImages } from "@/lib/media";

export function GalleryGrid({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(galleryImages.map((image) => image.category)))], []);
  const filtered = category === "All" ? galleryImages : galleryImages.filter((image) => image.category === category);
  const images = typeof limit === "number" ? filtered.slice(0, limit) : filtered;

  return (
    <>
      {showFilters ? (
        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${category === item ? "bg-sky-400 text-slate-950" : "border border-white/10 text-slate-300 hover:border-sky-300 hover:text-white"}`}
            >
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpen(image.src)}
            className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900 text-left shadow-2xl shadow-black/20 outline-none transition hover:-translate-y-1 hover:border-sky-300/60 focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
                priority={index < 3 && !limit}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-4">
                <p className="text-xs font-black uppercase tracking-[.2em] text-sky-300">{image.category}</p>
                <p className="mt-1 font-black text-white">{image.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {open ? (
        <button
          type="button"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[80] grid place-items-center bg-black/92 p-4 backdrop-blur-sm"
          aria-label="Close expanded gallery image"
        >
          <span className="absolute right-5 top-5 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white">Close</span>
          <span className="relative h-[82vh] w-full max-w-6xl">
            <Image src={open} alt="Expanded gallery image" fill className="object-contain" sizes="100vw" />
          </span>
        </button>
      ) : null}
    </>
  );
}

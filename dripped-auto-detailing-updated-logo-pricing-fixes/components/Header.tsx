"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";

const nav = [
  ["Services", "/services/exterior-detail"],
  ["Pricing", "/quote"],
  ["Gallery", "/gallery"],
  ["Reviews", "/reviews"],
  ["Areas", "/service-areas/las-vegas"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/82 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)} aria-label="Dripped Auto Detailing home">
          <Image src="/brand/dripped-logo.png" alt="Dripped Auto Detailing logo" width={220} height={70} priority className="h-12 w-auto object-contain" />
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 lg:flex" aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={site.phoneHref} className="text-sm font-bold text-slate-200 transition hover:text-sky-300">
            {site.phone}
          </a>
          <Link href="/quote" className="rounded-full bg-sky-400 px-5 py-2.5 text-sm font-black text-slate-950 transition hover:bg-sky-300">
            Get Quote
          </Link>
        </div>

        <button
          type="button"
          className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-white/10 bg-slate-950 px-4 py-5 md:hidden">
          <nav className="mx-auto grid max-w-7xl gap-3" aria-label="Mobile navigation">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-2xl border border-white/10 px-4 py-3 font-bold text-slate-200">
                {label}
              </Link>
            ))}
            <a href={site.phoneHref} className="rounded-2xl bg-sky-400 px-4 py-3 text-center font-black text-slate-950">
              Call / Text {site.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

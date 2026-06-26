import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-sm font-black uppercase tracking-[.25em] text-sky-400">404</p>
      <h1 className="mt-4 text-5xl font-black text-white">Page not found.</h1>
      <p className="mt-5 text-slate-300">This page took a wrong turn. Happens to URLs, not details.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-sky-400 px-7 py-4 font-black text-slate-950">Back Home</Link>
    </main>
  );
}

import { site } from "@/lib/site";

export function MapEmbed() {
  return (
    <div className="glass overflow-hidden rounded-[2rem]">
      <iframe
        title="Dripped Auto Detailing service map"
        src={site.mapEmbedUrl}
        className="h-[380px] w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <div className="p-5">
        <p className="font-black text-white">Mobile service across Las Vegas</p>
        <p className="mt-2 text-sm leading-6 text-slate-400">We service Las Vegas, Summerlin, Centennial Hills, North Las Vegas, Aliante, Henderson, and nearby areas by schedule.</p>
      </div>
    </div>
  );
}

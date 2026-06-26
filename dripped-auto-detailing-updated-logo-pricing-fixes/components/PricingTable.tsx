import Link from "next/link";
import { vehicleTypes } from "@/lib/site";

type PricingRow = {
  name: string;
  href: string;
  description: string;
  prices: { sedan: number; midSuv: number; truck: number };
  note?: string;
};

const rows: PricingRow[] = [
  {
    name: "Exterior Detail",
    href: "/services/exterior-detail",
    description: "Safe exterior reset with foam wash, clean wheels, dressed tires, and streak-free windows.",
    prices: { sedan: 50, midSuv: 60, truck: 70 },
  },
  {
    name: "Essential Detail",
    href: "/services/essential-detail",
    description: "Interior + exterior reset with vacuuming, wipe-downs, and odor neutralization.",
    prices: { sedan: 120, midSuv: 140, truck: 160 },
  },
  {
    name: "Premium Detail",
    href: "/services/premium-detail",
    description: "Upgraded detail with exterior protection, added gloss, and interior ozone treatment.",
    prices: { sedan: 150, midSuv: 170, truck: 190 },
  },
  {
    name: "Dripped Out Detail",
    href: "/services/dripped-out-detail",
    description: "Signature package with iron decon, clay treatment, ceramic SiO2 sealant, and interior conditioning.",
    prices: { sedan: 200, midSuv: 250, truck: 300 },
  },
  {
    name: "Interior Restore Detail",
    href: "/services/interior-restore-detail",
    description: "Deep interior-focused reset for heavier buildup, odors, and heavily used cabins.",
    prices: { sedan: 250, midSuv: 300, truck: 350 },
  },
  {
    name: "Ceramic Coating • 36-Month",
    href: "/services/ceramic-coatings",
    description: "Long-term paint protection package for new vehicle protection and gloss.",
    prices: { sedan: 650, midSuv: 850, truck: 850 },
    note: "Heavy paint correction adds $200 if needed.",
  },
  {
    name: "Ceramic Coating • 60-Month",
    href: "/services/ceramic-coatings",
    description: "Extended ceramic protection package for maximum durability.",
    prices: { sedan: 950, midSuv: 1150, truck: 1150 },
    note: "Heavy paint correction adds $200 if needed.",
  },
  {
    name: "Maintenance Plan • Bi-weekly",
    href: "/services/maintenance-plans",
    description: "Flat-rate recurring upkeep plan.",
    prices: { sedan: 80, midSuv: 80, truck: 80 },
    note: "Requires at least an Essential Detail before enrolling.",
  },
  {
    name: "Maintenance Plan • Monthly",
    href: "/services/maintenance-plans",
    description: "Flat-rate monthly upkeep plan.",
    prices: { sedan: 100, midSuv: 100, truck: 100 },
    note: "Requires at least an Essential Detail before enrolling.",
  },
];

export function PricingTable() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/60">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-white/5 text-slate-300">
            <tr>
              <th className="p-5 font-black uppercase tracking-[.16em]">Package</th>
              {vehicleTypes.map((vehicle) => (
                <th className="p-5 font-black uppercase tracking-[.16em]" key={vehicle.id}>{vehicle.label}</th>
              ))}
              <th className="p-5 font-black uppercase tracking-[.16em]">Book</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="border-t border-white/10 align-top">
                <td className="p-5">
                  <Link href={row.href} className="font-black text-white hover:text-sky-300">{row.name}</Link>
                  <p className="mt-2 max-w-xs leading-6 text-slate-400">{row.description}</p>
                  {row.note ? <p className="mt-2 text-xs font-bold text-sky-300">{row.note}</p> : null}
                </td>
                {vehicleTypes.map((vehicle) => (
                  <td className="p-5 text-2xl font-black text-white" key={vehicle.id}>${row.prices[vehicle.id]}</td>
                ))}
                <td className="p-5"><Link href="/quote" className="rounded-full bg-sky-400 px-4 py-2 text-xs font-black text-slate-950">Quote</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

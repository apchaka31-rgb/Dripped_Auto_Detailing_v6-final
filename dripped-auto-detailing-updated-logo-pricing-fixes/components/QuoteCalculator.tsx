"use client";

import { useMemo, useState } from "react";
import { addOns, quotePackages, site, vehicleTypes, type VehicleId } from "@/lib/site";

function getAddonPrice(price: number | { sedan?: number; midSuv?: number; truck?: number }, vehicle: VehicleId) {
  return typeof price === "number" ? price : price[vehicle] ?? 0;
}

export function QuoteCalculator() {
  const [vehicle, setVehicle] = useState<VehicleId>("sedan");
  const [pkg, setPkg] = useState(quotePackages[3]?.id ?? quotePackages[0].id);
  const [selected, setSelected] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const service = quotePackages.find((item) => item.id === pkg) ?? quotePackages[0];
  const selectedAddOns = addOns.filter((item) => selected.includes(item.id));
  const addOnTotal = selectedAddOns.reduce((sum, item) => sum + getAddonPrice(item.price, vehicle), 0);
  const total = useMemo(() => service.prices[vehicle] + addOnTotal, [service, vehicle, addOnTotal]);
  const vehicleLabel = vehicleTypes.find((item) => item.id === vehicle)?.label ?? "Vehicle";
  const message = encodeURIComponent(
    `Hi Dripped Auto Detailing, I would like a quote. Vehicle type: ${vehicleLabel}. Package: ${service.name}. Add-ons: ${selectedAddOns.length ? selectedAddOns.map((item) => `${item.name} (${typeof item.price === "number" ? `$${item.price}` : vehicle === "sedan" ? "$80" : "$120"})`).join(", ") : "None"}. Estimated total: $${total}. Notes: ${notes || "None"}`,
  );

  return (
    <div className="glass overflow-hidden rounded-[2rem] p-5 md:p-7">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr_.8fr]">
        <label className="block">
          <span className="text-sm font-bold text-slate-300">Vehicle type</span>
          <select
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300"
            value={vehicle}
            onChange={(event) => setVehicle(event.target.value as VehicleId)}
          >
            {vehicleTypes.map((item) => (
              <option key={item.id} value={item.id}>{item.label}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-bold text-slate-300">Package</span>
          <select
            className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300"
            value={pkg}
            onChange={(event) => setPkg(event.target.value)}
          >
            {quotePackages.map((item) => (
              <option key={item.id} value={item.id}>{item.name}</option>
            ))}
          </select>
        </label>

        <div className="rounded-[1.5rem] bg-sky-400 p-5 text-slate-950 shadow-[0_0_55px_rgba(56,189,248,.22)]">
          <p className="text-sm font-black uppercase tracking-[.16em]">Estimated total</p>
          <p className="mt-2 text-5xl font-black">${total}</p>
          <p className="mt-2 text-sm font-bold opacity-80">Starting estimate before inspection.</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-sky-300/20 bg-sky-400/10 p-4">
        <p className="text-sm font-black text-white">{service.name}</p>
        <p className="mt-1 text-sm leading-6 text-slate-300">{service.description}</p>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {addOns.map((item) => {
          const active = selected.includes(item.id);
          const addOnPrice = getAddonPrice(item.price, vehicle);
          return (
            <label key={item.id} className={`cursor-pointer rounded-2xl border p-4 transition ${active ? "border-sky-300 bg-sky-400/10" : "border-white/10 bg-slate-950/50 hover:border-sky-300/50"}`}>
              <span className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 accent-sky-400"
                  checked={active}
                  onChange={(event) => setSelected(event.target.checked ? [...selected, item.id] : selected.filter((id) => id !== item.id))}
                />
                <span>
                  <span className="block font-black text-white">{item.name} +${addOnPrice}</span>
                  <span className="mt-1 block text-xs font-bold uppercase tracking-[.14em] text-sky-300">{item.displayPrice}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-400">{item.description}</span>
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <label className="mt-6 block">
        <span className="text-sm font-bold text-slate-300">Vehicle notes</span>
        <textarea
          className="mt-2 min-h-24 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300"
          placeholder="Example: black truck, pet hair, stains, ceramic coating question, apartment parking, etc."
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a href={`${site.smsHref}?&body=${message}`} className="rounded-full bg-white px-7 py-4 text-center font-black text-slate-950 transition hover:bg-sky-100">
          Text This Quote
        </a>
        <a href={site.phoneHref} className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white transition hover:border-sky-300">
          Call {site.phone}
        </a>
        <p className="text-sm leading-6 text-slate-400">Estimates can change with vehicle size, condition, excessive pet hair, stains, oxidation, heavy paint correction, or special requests.</p>
      </div>
    </div>
  );
}

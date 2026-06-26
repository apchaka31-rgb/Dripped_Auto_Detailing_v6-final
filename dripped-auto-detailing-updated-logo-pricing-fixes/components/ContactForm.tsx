"use client";

import { useMemo, useState } from "react";
import { quotePackages, site, vehicleTypes, type VehicleId } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [vehicleType, setVehicleType] = useState<VehicleId>("sedan");
  const [pkg, setPkg] = useState(quotePackages[3]?.id ?? quotePackages[0].id);
  const [message, setMessage] = useState("");
  const service = quotePackages.find((item) => item.id === pkg) ?? quotePackages[0];
  const estimated = service.prices[vehicleType];

  const smsBody = useMemo(() => encodeURIComponent(
    `Hi Dripped Auto Detailing, my name is ${name || "___"}. My phone is ${phone || "___"}. Vehicle: ${vehicle || vehicleTypes.find((item) => item.id === vehicleType)?.label}. Package: ${service.name}. Starting estimate shown: $${estimated}. Notes: ${message || "___"}`,
  ), [name, phone, vehicle, vehicleType, service.name, estimated, message]);

  return (
    <form className="glass grid gap-4 rounded-[2rem] p-6" onSubmit={(event) => event.preventDefault()}>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-slate-300">Name</span>
          <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-300">Phone</span>
          <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Best callback number" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-bold text-slate-300">Vehicle</span>
        <input className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300" value={vehicle} onChange={(event) => setVehicle(event.target.value)} placeholder="Year, make, model, color" />
      </label>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-slate-300">Vehicle type</span>
          <select className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300" value={vehicleType} onChange={(event) => setVehicleType(event.target.value as VehicleId)}>
            {vehicleTypes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-bold text-slate-300">Package</span>
          <select className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300" value={pkg} onChange={(event) => setPkg(event.target.value)}>
            {quotePackages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-bold text-slate-300">Message</span>
        <textarea className="mt-2 min-h-32 w-full rounded-2xl border border-white/10 bg-slate-950 p-4 text-white outline-none focus:border-sky-300" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Location, condition, stains, pet hair, ceramic coating questions, preferred dates..." />
      </label>
      <div className="rounded-2xl border border-sky-300/25 bg-sky-400/10 p-4">
        <p className="text-sm font-bold text-slate-300">Starting estimate</p>
        <p className="mt-1 text-4xl font-black text-white">${estimated}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={`${site.smsHref}?&body=${smsBody}`} className="rounded-full bg-sky-400 px-7 py-4 text-center font-black text-slate-950">Text Booking Request</a>
        <a href={site.phoneHref} className="rounded-full border border-white/15 px-7 py-4 text-center font-black text-white">Call {site.phone}</a>
      </div>
    </form>
  );
}

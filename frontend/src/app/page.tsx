"use client";

import {
  Globe2,
  Trees,
  Waves,
  Building2,
  CloudRain,
  Search,
  Bell,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    title: "Forest & Vegetation",
    description: "Monitor vegetation and forest-cover changes.",
    icon: Trees,
  },
  {
    title: "Water Bodies",
    description: "Explore rivers, lakes and wetlands.",
    icon: Waves,
  },
  {
    title: "Urban Expansion",
    description: "Track land-use and city development.",
    icon: Building2,
  },
  {
    title: "Flood & Coastal",
    description: "Investigate flooding and coastal changes.",
    icon: CloudRain,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D17] text-white">
      <header className="flex h-20 items-center justify-between border-b border-white/10 px-8">
        <div className="flex items-center gap-3">
          <Globe2 className="text-emerald-400" size={30} />
          <span className="text-xl font-semibold tracking-wide">
            EarthMemory
          </span>
        </div>

        <div className="flex items-center gap-5">
          <Search className="text-slate-400" />
          <Bell className="text-slate-400" />
          <div className="h-9 w-9 rounded-full bg-emerald-500/20" />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-8 py-12">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-emerald-400">
          Planetary Intelligence
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Understand how our planet is changing.
        </h1>

        <p className="mt-5 max-w-2xl text-slate-400">
          Explore environmental changes through historical satellite observations,
          geographic intelligence and scientific evidence.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group rounded-2xl border border-white/10 bg-[#101827] p-6 transition hover:border-emerald-400/50 hover:bg-[#142131]"
              >
                <Icon size={28} className="mb-6 text-emerald-400" />
                <h2 className="text-lg font-semibold">{category.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {category.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm text-emerald-400">
                  Explore <ArrowUpRight size={16} />
                </div>
              </div>
            );
          })}
        </div>

        <section className="mt-10 rounded-2xl border border-white/10 bg-[#101827] p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Global Earth Explorer</h2>
              <p className="mt-2 text-sm text-slate-400">
                Our interactive environmental map will appear here.
              </p>
            </div>
            <Globe2 size={32} className="text-emerald-400" />
          </div>

          <div className="mt-6 flex min-h-64 items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#080D17]">
            <div className="text-center">
              <Globe2 size={48} className="mx-auto text-emerald-400/60" />
              <p className="mt-4 text-slate-400">
                Interactive map coming in Step 3
              </p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

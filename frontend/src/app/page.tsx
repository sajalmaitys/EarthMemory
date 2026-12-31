"use client";

import { useMemo, useState } from "react";
import { Globe2, Clock } from "lucide-react";
import { DOMAINS, OBSERVATIONS } from "@/lib/mockData";
import { DomainId, RegionObservation } from "@/types/earth";
import { Sidebar, NavSection } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { DomainCards } from "@/components/dashboard/DomainCards";
import { ObservationPanel } from "@/components/dashboard/ObservationPanel";
import { EarthMap } from "@/components/map/EarthMap";
import { TrendChart } from "@/components/charts/TrendChart";
import { ExplorerView } from "@/components/views/ExplorerView";
import { MonitoringView } from "@/components/views/MonitoringView";
import { ReportsView } from "@/components/views/ReportsView";

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavSection>("overview");
  const [activeDomain, setActiveDomain] = useState<DomainId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedObsId, setSelectedObsId] = useState<string>(OBSERVATIONS[0].id);
  const [selectedYear, setSelectedYear] = useState<number>(2025);

  // Filter observations by selected domain and search query
  const filteredObservations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return OBSERVATIONS.filter((obs) => {
      const matchesDomain = activeDomain === "all" || obs.domain === activeDomain;
      const matchesSearch =
        !query ||
        obs.name.toLowerCase().includes(query) ||
        obs.location.toLowerCase().includes(query);
      return matchesDomain && matchesSearch;
    });
  }, [activeDomain, searchQuery]);

  // Keep selected observation valid even when filters change
  const selectedObservation: RegionObservation = useMemo(() => {
    return (
      filteredObservations.find((o) => o.id === selectedObsId) ??
      filteredObservations[0] ??
      OBSERVATIONS[0]
    );
  }, [filteredObservations, selectedObsId]);

  const activeDomainConfig = useMemo(() => {
    return (
      DOMAINS.find((d) => d.id === selectedObservation.domain) ?? DOMAINS[0]
    );
  }, [selectedObservation.domain]);

  const handleDomainSelect = (domain: DomainId | "all") => {
    setActiveDomain(domain);
    if (domain !== "all") {
      const firstMatch = OBSERVATIONS.find((o) => o.domain === domain);
      if (firstMatch) setSelectedObsId(firstMatch.id);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#060B14] text-slate-100">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        activeDomain={activeDomain}
        onSelectDomain={handleDomainSelect}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Mobile navigation pills */}
        <div className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#080D17] px-4 py-2.5 lg:hidden">
          {(
            [
              ["overview", "Dashboard"],
              ["explorer", "Earth Explorer"],
              ["monitoring", "Alerts & Watch"],
              ["reports", "Earth Reports"],
            ] as [NavSection, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveNav(id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                activeNav === id
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 md:px-8">
          {activeNav === "explorer" ? (
            <ExplorerView
              observations={filteredObservations}
              domains={DOMAINS}
              selectedObservation={selectedObservation}
              onSelectObservation={(obs) => setSelectedObsId(obs.id)}
            />
          ) : activeNav === "monitoring" ? (
            <MonitoringView
              observations={filteredObservations}
              onInspectRegion={(obs) => {
                setSelectedObsId(obs.id);
                setActiveNav("explorer");
              }}
            />
          ) : activeNav === "reports" ? (
            <ReportsView
              observations={filteredObservations}
              selectedObservation={selectedObservation}
              onSelectObservation={(obs) => setSelectedObsId(obs.id)}
            />
          ) : (
            <>
              {/* Page header */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
                    Planetary Intelligence
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-white md:text-3xl">
                    Understand how our planet is changing.
                  </h1>
                </div>

                {activeDomain !== "all" && (
                  <button
                    type="button"
                    onClick={() => setActiveDomain("all")}
                    className="rounded-xl border border-white/10 bg-[#101827] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
                  >
                    Show All 4 Domains
                  </button>
                )}
              </div>

              {/* Four domain cards */}
              <DomainCards
                domains={DOMAINS}
                activeDomain={activeDomain}
                onSelectDomain={handleDomainSelect}
              />

              {/* Map + Evidence panel */}
              <div className="grid gap-6 lg:grid-cols-12">
                <section className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101827] p-5 lg:col-span-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Globe2 size={20} className="text-emerald-400" />
                      <div>
                        <h2 className="text-base font-semibold text-white">
                          Global Earth Explorer
                        </h2>
                        <p className="text-xs text-slate-400">
                          Click any monitoring marker to inspect historical change
                        </p>
                      </div>
                    </div>

                    {/* Quick region pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {filteredObservations.map((obs) => (
                        <button
                          key={obs.id}
                          type="button"
                          onClick={() => setSelectedObsId(obs.id)}
                          className={`rounded-lg px-2.5 py-1 text-xs transition ${
                            obs.id === selectedObservation.id
                              ? "bg-emerald-500/20 font-medium text-emerald-300 border border-emerald-400/40"
                              : "bg-[#080D17] text-slate-400 border border-white/10 hover:text-white"
                          }`}
                        >
                          {obs.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <EarthMap
                    observations={filteredObservations}
                    domains={DOMAINS}
                    selectedObservation={selectedObservation}
                    onSelectObservation={(obs) => setSelectedObsId(obs.id)}
                  />

                  {/* Earth Timeline year selector */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#080D17] px-4 py-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                      <Clock size={14} className="text-emerald-400" />
                      Earth Timeline
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedObservation.timeline.map((pt) => (
                        <button
                          key={pt.year}
                          type="button"
                          onClick={() => setSelectedYear(pt.year)}
                          className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                            selectedYear === pt.year
                              ? "bg-emerald-500 text-slate-950"
                              : "bg-[#101827] text-slate-400 hover:text-white"
                          }`}
                        >
                          {pt.year}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                <div className="lg:col-span-4">
                  <ObservationPanel
                    observation={selectedObservation}
                    selectedYear={selectedYear}
                  />
                </div>
              </div>

              {/* Historical trajectory chart */}
              <TrendChart
                observation={selectedObservation}
                accentColor={activeDomainConfig.accentColor}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}

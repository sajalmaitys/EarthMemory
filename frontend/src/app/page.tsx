"use client";

import { useMemo, useState } from "react";
import { Globe2, Clock, Sparkles } from "lucide-react";
import { DOMAINS, OBSERVATIONS } from "@/lib/mockData";
import { DomainId, RegionObservation } from "@/types/earth";
import { Sidebar, NavSection } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { DomainCards } from "@/components/dashboard/DomainCards";
import { ObservationPanel } from "@/components/dashboard/ObservationPanel";
import { EarthMap } from "@/components/map/EarthMap";
import { TrendChart } from "@/components/charts/TrendChart";
import { DomainComparisonChart } from "@/components/charts/DomainComparisonChart";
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
      const domainMeta = DOMAINS.find((d) => d.id === obs.domain);
      const searchableText = [
        obs.name,
        obs.location,
        obs.domain,
        domainMeta?.title ?? "",
        obs.metricLabel,
        obs.possibleExplanation,
        ...obs.evidenceSources,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);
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
    <div className="flex min-h-screen bg-[#fcfaf7] text-[#423d38]">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        activeDomain={activeDomain}
        onSelectDomain={handleDomainSelect}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          results={filteredObservations}
          onSelectResult={(obs) => {
            setSelectedObsId(obs.id);
            setActiveDomain("all");
          }}
        />

        {/* Mobile navigation pills */}
        <div className="flex gap-2 overflow-x-auto border-b border-white/10 bg-black/70 px-4 py-2.5 text-white backdrop-blur-[12px] lg:hidden">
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
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-bold transition ${
                activeNav === id
                  ? "bg-[#fe6e00] text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <main className="mx-auto w-full max-w-[1400px] flex-1 space-y-6 px-4 py-6 md:px-8">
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
                  <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
                    Planetary Intelligence
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#423d38] md:text-[2rem] md:leading-[2.5rem]">
                    Understand how our planet is changing.
                  </h1>
                </div>

                {activeDomain !== "all" && (
                  <button
                    type="button"
                    onClick={() => setActiveDomain("all")}
                    className="h-10 rounded-[6px] bg-[#fe6e00] px-4 text-sm font-medium text-white transition hover:bg-[#ff6b00]"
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

              {/* Active Domain Intelligence Banner */}
              {activeDomain !== "all" && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#f97015]/40 bg-white px-5 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
                      Focused Domain: {activeDomainConfig.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#797067]">
                      Index: <span className="font-semibold text-[#423d38]">{activeDomainConfig.spectralIndex}</span>{" "}
                      • Sensors: <span className="font-semibold text-[#423d38]">{activeDomainConfig.primarySensors}</span>
                    </p>
                  </div>
                  <span className="rounded-full bg-[#fef9c2] px-3 py-1 text-xs font-semibold text-[#874b00]">
                    {filteredObservations.length} active study areas
                  </span>
                </div>
              )}

              {/* Quick natural-language planetary investigations */}
              <div className="flex flex-wrap items-center gap-2 rounded-[12px] border border-[#e3e0dd] bg-white px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
                  <Sparkles size={14} />
                  Quick Investigations:
                </span>
                {[
                  {
                    label: "Forests in West Bengal since 2015",
                    obsId: "sundarbans-north",
                  },
                  {
                    label: "Amazon Rondônia canopy loss",
                    obsId: "amazon-rondonia",
                  },
                  {
                    label: "Mekong Delta flood extent",
                    obsId: "mekong-delta-coast",
                  },
                  {
                    label: "Pearl River urban expansion",
                    obsId: "pearl-river-delta",
                  },
                ].map((q) => (
                  <button
                    key={q.obsId}
                    type="button"
                    onClick={() => {
                      setActiveDomain("all");
                      setSearchQuery("");
                      setSelectedObsId(q.obsId);
                    }}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      selectedObservation.id === q.obsId
                        ? "border-[#fe6e00] bg-[#fe6e00] text-white"
                        : "border-[#e3e0dd] bg-[#fcfaf7] text-[#423d38] hover:border-[#fe6e00]/50 hover:text-[#fe6e00]"
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>

              {/* Map + Evidence panel */}
              <div className="grid gap-6 lg:grid-cols-12">
                <section className="flex flex-col justify-between rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)] lg:col-span-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Globe2 size={20} className="text-[#fe6e00]" />
                      <div>
                        <h2 className="text-lg font-bold text-[#423d38]">
                          Global Earth Explorer
                        </h2>
                        <p className="text-xs text-[#797067]">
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
                          className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition ${
                            obs.id === selectedObservation.id
                              ? "border-[#fe6e00] bg-[#fe6e00] text-white"
                              : "border-[#e3e0dd] bg-[#fcfaf7] text-[#797067] hover:border-[#d1d5dc] hover:text-[#423d38]"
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
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] px-4 py-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.05em] text-[#423d38]">
                      <Clock size={14} className="text-[#fe6e00]" />
                      Earth Timeline
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedObservation.timeline.map((pt) => (
                        <button
                          key={pt.year}
                          type="button"
                          onClick={() => setSelectedYear(pt.year)}
                          className={`rounded-[6px] px-3 py-1 text-xs font-semibold transition ${
                            selectedYear === pt.year
                              ? "bg-[#fe6e00] text-white"
                              : "bg-[#f3f4f6] text-[#797067] hover:text-[#423d38]"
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

              {/* Historical trajectory + cross-region comparison charts */}
              <div className="grid gap-6 lg:grid-cols-2">
                <TrendChart
                  observation={selectedObservation}
                  accentColor={activeDomainConfig.accentColor}
                />
                <DomainComparisonChart
                  observations={filteredObservations}
                  selectedId={selectedObservation.id}
                  onSelectObservation={(obs) => setSelectedObsId(obs.id)}
                />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

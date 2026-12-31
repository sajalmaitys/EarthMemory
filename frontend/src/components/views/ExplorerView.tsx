"use client";

import { useState } from "react";
import { Globe2, ArrowLeftRight } from "lucide-react";
import { DomainConfig, RegionObservation } from "@/types/earth";
import { EarthMap } from "@/components/map/EarthMap";
import { ObservationPanel } from "@/components/dashboard/ObservationPanel";

interface ExplorerViewProps {
  observations: RegionObservation[];
  domains: DomainConfig[];
  selectedObservation: RegionObservation;
  onSelectObservation: (obs: RegionObservation) => void;
}

/**
 * Full-focus Earth Explorer view with two-year comparison (e.g. 2015 vs 2025).
 */
export function ExplorerView({
  observations,
  domains,
  selectedObservation,
  onSelectObservation,
}: ExplorerViewProps) {
  const years = selectedObservation.timeline.map((t) => t.year);
  const [baselineYear, setBaselineYear] = useState<number>(years[0] ?? 2015);
  const [targetYear, setTargetYear] = useState<number>(
    years[years.length - 1] ?? 2025
  );

  const basePoint =
    selectedObservation.timeline.find((t) => t.year === baselineYear) ??
    selectedObservation.timeline[0];
  const targetPoint =
    selectedObservation.timeline.find((t) => t.year === targetYear) ??
    selectedObservation.timeline[selectedObservation.timeline.length - 1];

  const periodDelta = Number((targetPoint.value - basePoint.value).toFixed(1));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
            Earth Explorer
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white">
            Compare Historical Satellite Observations
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {observations.map((obs) => (
            <button
              key={obs.id}
              type="button"
              onClick={() => onSelectObservation(obs)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                obs.id === selectedObservation.id
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                  : "border-white/10 bg-[#101827] text-slate-400 hover:text-white"
              }`}
            >
              {obs.name}
            </button>
          ))}
        </div>
      </div>

      {/* Two-year comparison bar */}
      <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#101827] p-5 md:grid-cols-3">
        <div>
          <label className="text-xs text-slate-400">Baseline Year</label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {years.map((y) => (
              <button
                key={`base-${y}`}
                type="button"
                onClick={() => setBaselineYear(y)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  baselineYear === y
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-[#080D17] text-slate-400 hover:text-white"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-400">Comparison Year</label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {years.map((y) => (
              <button
                key={`target-${y}`}
                type="button"
                onClick={() => setTargetYear(y)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  targetYear === y
                    ? "bg-emerald-500 text-slate-950"
                    : "bg-[#080D17] text-slate-400 hover:text-white"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080D17] px-4 py-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              <ArrowLeftRight size={13} className="text-emerald-400" />
              Net Change ({baselineYear} → {targetYear})
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {periodDelta >= 0 ? `+${periodDelta}` : periodDelta}{" "}
              {selectedObservation.metricUnit}
            </p>
          </div>
          <Globe2 size={24} className="text-emerald-400/70" />
        </div>
      </div>

      {/* Expanded Map + Evidence */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#101827] p-5 lg:col-span-8">
          <EarthMap
            observations={observations}
            domains={domains}
            selectedObservation={selectedObservation}
            onSelectObservation={onSelectObservation}
          />
        </div>
        <div className="lg:col-span-4">
          <ObservationPanel
            observation={selectedObservation}
            selectedYear={targetYear}
          />
        </div>
      </div>
    </div>
  );
}

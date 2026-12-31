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
  const [splitPercent, setSplitPercent] = useState<number>(50);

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
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
            Earth Explorer
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#423d38]">
            Compare Historical Satellite Observations
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {observations.map((obs) => (
            <button
              key={obs.id}
              type="button"
              onClick={() => onSelectObservation(obs)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition ${
                obs.id === selectedObservation.id
                  ? "border-[#fe6e00] bg-[#fe6e00] text-white"
                  : "border-[#e3e0dd] bg-white text-[#797067] hover:border-[#d1d5dc] hover:text-[#423d38]"
              }`}
            >
              {obs.name}
            </button>
          ))}
        </div>
      </div>

      {/* Two-year comparison bar */}
      <div className="grid gap-4 rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)] md:grid-cols-3">
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.05em] text-[#797067]">
            Baseline Year
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {years.map((y) => (
              <button
                key={`base-${y}`}
                type="button"
                onClick={() => setBaselineYear(y)}
                className={`rounded-[6px] px-2.5 py-1 text-xs font-semibold transition ${
                  baselineYear === y
                    ? "bg-[#fe6e00] text-white"
                    : "bg-[#f3f4f6] text-[#797067] hover:text-[#423d38]"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.05em] text-[#797067]">
            Comparison Year
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {years.map((y) => (
              <button
                key={`target-${y}`}
                type="button"
                onClick={() => setTargetYear(y)}
                className={`rounded-[6px] px-2.5 py-1 text-xs font-semibold transition ${
                  targetYear === y
                    ? "bg-[#fe6e00] text-white"
                    : "bg-[#f3f4f6] text-[#797067] hover:text-[#423d38]"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] px-4 py-3">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-medium text-[#797067]">
              <ArrowLeftRight size={13} className="text-[#fe6e00]" />
              Net Change ({baselineYear} → {targetYear})
            </p>
            <p className="mt-1 text-xl font-bold text-[#423d38]">
              {periodDelta >= 0 ? `+${periodDelta}` : periodDelta}{" "}
              {selectedObservation.metricUnit}
            </p>
          </div>
          <Globe2 size={24} className="text-[#fe6e00]" />
        </div>
      </div>

      {/* Expanded Map + Evidence */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)] lg:col-span-8">
          <EarthMap
            observations={observations}
            domains={domains}
            selectedObservation={selectedObservation}
            onSelectObservation={onSelectObservation}
          />

          {/* Interactive Before / After Comparison Slider */}
          <div className="rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold uppercase tracking-[0.05em] text-[#423d38]">
                Before / After Comparison ({baselineYear} vs {targetYear})
              </span>
              <span className="font-mono text-[#797067]">
                Split: {splitPercent}% {baselineYear} / {100 - splitPercent}%{" "}
                {targetYear}
              </span>
            </div>

            <div className="relative mt-3 h-14 overflow-hidden rounded-md border border-[#e3e0dd] bg-[#edebe9]">
              <div
                className="flex h-full items-center justify-between bg-[#423d38] px-4 text-xs font-semibold text-white"
                style={{ width: `${splitPercent}%` }}
              >
                <span className="truncate">
                  {baselineYear}: {basePoint.value} {selectedObservation.metricUnit}
                </span>
              </div>
              <div
                className="absolute right-0 top-0 flex h-full items-center justify-end px-4 text-xs font-semibold text-[#423d38]"
                style={{ width: `${100 - splitPercent}%` }}
              >
                <span className="truncate">
                  {targetYear}: {targetPoint.value} {selectedObservation.metricUnit}
                </span>
              </div>
            </div>

            <input
              type="range"
              min={15}
              max={85}
              value={splitPercent}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              className="mt-3 w-full accent-[#fe6e00]"
            />
          </div>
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

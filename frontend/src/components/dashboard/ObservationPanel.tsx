"use client";

import { AlertTriangle, CheckCircle2, Database, MapPin, Calendar } from "lucide-react";
import { RegionObservation } from "@/types/earth";

interface ObservationPanelProps {
  observation: RegionObservation;
  selectedYear: number;
}

export function ObservationPanel({
  observation,
  selectedYear,
}: ObservationPanelProps) {
  const yearPoint =
    observation.timeline.find((pt) => pt.year === selectedYear) ??
    observation.timeline[observation.timeline.length - 1];

  const firstYear = observation.timeline[0]?.year ?? 2015;
  const lastYear =
    observation.timeline[observation.timeline.length - 1]?.year ?? 2025;
  const spanYears = Math.max(1, lastYear - firstYear);
  const annualRate = (observation.affectedAreaKm2 / spanYears).toFixed(2);

  return (
    <div className="flex h-full flex-col justify-between rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
            Environmental Observation
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef9c2] px-2.5 py-1 text-xs font-semibold text-[#874b00]">
            <AlertTriangle size={12} />
            {observation.causeStatus}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-[#423d38]">
          {observation.name}
        </h3>
        <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-[#797067]">
          <span className="flex items-center gap-1">
            <MapPin size={13} />
            {observation.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={13} />
            {observation.period}
          </span>
        </div>

        {/* Key measurement box */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-3.5">
            <p className="text-xs font-medium text-[#797067]">Detected Change</p>
            <p className="mt-1 text-2xl font-bold text-[#423d38]">
              {observation.affectedAreaKm2} km²
            </p>
            <p className="mt-0.5 text-[11px] text-[#797067]">
              Rate: {annualRate} km²/yr ({observation.period})
            </p>
          </div>

          <div className="rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-3.5">
            <p className="text-xs font-medium text-[#797067]">
              Snapshot ({yearPoint.year})
            </p>
            <p className="mt-1 text-2xl font-bold text-[#fe6e00]">
              {yearPoint.deltaKm2 >= 0 ? `+${yearPoint.deltaKm2}` : yearPoint.deltaKm2}{" "}
              {observation.metricUnit}
            </p>
            <p className="mt-0.5 text-[11px] text-[#797067]">
              Confidence: {observation.confidence}
            </p>
          </div>
        </div>

        {/* Possible explanation (kept separate from observed change) */}
        <div className="mt-4 rounded-lg border border-[#e3e0dd] bg-[#edebe9]/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#423d38]">
            Possible Explanation
          </p>
          <p className="mt-1.5 text-sm leading-5 text-[#797067]">
            {observation.possibleExplanation}
          </p>
        </div>
      </div>

      {/* Evidence sources */}
      <div className="mt-5 border-t border-[#e3e0dd] pt-4">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.05em] text-[#423d38]">
          <Database size={13} className="text-[#fe6e00]" />
          Evidence & Sources
        </div>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {observation.evidenceSources.map((src) => (
            <span
              key={src}
              className="inline-flex items-center gap-1 rounded-md border border-[#e3e0dd] bg-[#f3f4f6] px-2.5 py-1 text-xs font-medium text-[#423d38]"
            >
              <CheckCircle2 size={11} className="text-[#00c758]" />
              {src}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

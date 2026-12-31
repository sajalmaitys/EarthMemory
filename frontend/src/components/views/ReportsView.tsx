"use client";

import { FileText, Download, CheckCircle2, AlertTriangle } from "lucide-react";
import { RegionObservation } from "@/types/earth";

interface ReportsViewProps {
  observations: RegionObservation[];
  selectedObservation: RegionObservation;
  onSelectObservation: (obs: RegionObservation) => void;
}

/**
 * Earth Reports view: previews structured findings and exports a Markdown report.
 */
export function ReportsView({
  observations,
  selectedObservation,
  onSelectObservation,
}: ReportsViewProps) {
  const handleDownloadMarkdown = () => {
    const markdown = [
      `# EarthMemory Environmental Report — ${selectedObservation.name}`,
      "",
      `- **Location:** ${selectedObservation.location}`,
      `- **Study Period:** ${selectedObservation.period}`,
      `- **Detected Change:** ${selectedObservation.affectedAreaKm2} ${selectedObservation.metricUnit}`,
      `- **Metric:** ${selectedObservation.metricLabel}`,
      `- **Confidence:** ${selectedObservation.confidence}`,
      `- **Attribution Status:** ${selectedObservation.causeStatus}`,
      "",
      `## Possible Explanation`,
      selectedObservation.possibleExplanation,
      "",
      `## Evidence & Data Sources`,
      ...selectedObservation.evidenceSources.map((s) => `- ${s}`),
      "",
      `## Timeline (${selectedObservation.period})`,
      ...selectedObservation.timeline.map(
        (t) => `- **${t.year}:** ${t.value} ${selectedObservation.metricUnit} (Δ ${t.deltaKm2} ${selectedObservation.metricUnit})`
      ),
      "",
      `## Limitations & Next Steps`,
      `Satellite change detection identifies physical surface changes and does not automatically verify human or natural causes without field validation.`,
    ].join("\n");

    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `earthmemory-report-${selectedObservation.id}.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
            Earth Reports
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white">
            Evidence-Based Environmental Reports
          </h1>
        </div>

        <button
          type="button"
          onClick={handleDownloadMarkdown}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          <Download size={16} />
          Download Report (.md)
        </button>
      </div>

      {/* Region selector */}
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

      {/* Report preview */}
      <div className="rounded-2xl border border-white/10 bg-[#101827] p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <FileText size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">
                {selectedObservation.name}
              </h2>
              <p className="text-xs text-slate-400">
                {selectedObservation.location} • Study Period:{" "}
                {selectedObservation.period}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
            <AlertTriangle size={12} />
            {selectedObservation.causeStatus}
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#080D17] p-4">
            <p className="text-xs text-slate-400">Affected Area</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {selectedObservation.affectedAreaKm2}{" "}
              {selectedObservation.metricUnit}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080D17] p-4">
            <p className="text-xs text-slate-400">Primary Metric</p>
            <p className="mt-1 text-lg font-semibold text-white">
              {selectedObservation.metricLabel}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#080D17] p-4">
            <p className="text-xs text-slate-400">Confidence Level</p>
            <p className="mt-1 text-lg font-semibold text-emerald-400">
              {selectedObservation.confidence}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-white/10 bg-[#080D17] p-4">
            <h3 className="text-sm font-semibold text-white">
              Possible Explanation & Limitations
            </h3>
            <p className="mt-1.5 text-xs leading-6 text-slate-400">
              {selectedObservation.possibleExplanation}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Data Sources</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedObservation.evidenceSources.map((src) => (
                <span
                  key={src}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080D17] px-3 py-1.5 text-xs text-slate-300"
                >
                  <CheckCircle2 size={12} className="text-emerald-400" />
                  {src}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

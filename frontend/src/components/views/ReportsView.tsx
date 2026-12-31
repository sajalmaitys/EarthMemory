"use client";

import { FileText, Download, CheckCircle2, AlertTriangle, Printer, FileJson } from "lucide-react";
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
        (t) =>
          `- **${t.year}:** ${t.value} ${selectedObservation.metricUnit} (Δ ${t.deltaKm2} ${selectedObservation.metricUnit})`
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

  const handleDownloadJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      platform: "EarthMemory",
      observation: selectedObservation,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `earthmemory-report-${selectedObservation.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
            Earth Reports
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#423d38]">
            Evidence-Based Environmental Reports
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center gap-2 rounded-[6px] border border-[#e3e0dd] bg-white px-3.5 text-sm font-medium text-[#423d38] transition hover:border-[#d1d5dc]"
          >
            <Printer size={15} />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex h-10 items-center gap-2 rounded-[6px] border border-[#e3e0dd] bg-white px-3.5 text-sm font-medium text-[#423d38] transition hover:border-[#d1d5dc]"
          >
            <FileJson size={15} />
            Export JSON
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex h-10 items-center gap-2 rounded-[6px] bg-[#fe6e00] px-4 text-sm font-medium text-white transition hover:bg-[#ff6b00]"
          >
            <Download size={16} />
            Download (.md)
          </button>
        </div>
      </div>

      {/* Region selector */}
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

      {/* Report preview */}
      <div className="rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)] md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e3e0dd] pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e3e0dd] bg-[#edebe9] text-[#fe6e00]">
              <FileText size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#423d38]">
                {selectedObservation.name}
              </h2>
              <p className="text-xs text-[#797067]">
                {selectedObservation.location} • Study Period:{" "}
                {selectedObservation.period}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef9c2] px-3 py-1 text-xs font-semibold text-[#874b00]">
            <AlertTriangle size={12} />
            {selectedObservation.causeStatus}
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-4">
            <p className="text-xs font-medium text-[#797067]">Affected Area</p>
            <p className="mt-1 text-2xl font-bold text-[#423d38]">
              {selectedObservation.affectedAreaKm2}{" "}
              {selectedObservation.metricUnit}
            </p>
          </div>
          <div className="rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-4">
            <p className="text-xs font-medium text-[#797067]">Primary Metric</p>
            <p className="mt-1 text-lg font-bold text-[#423d38]">
              {selectedObservation.metricLabel}
            </p>
          </div>
          <div className="rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-4">
            <p className="text-xs font-medium text-[#797067]">Confidence Level</p>
            <p className="mt-1 text-lg font-bold text-[#016630]">
              {selectedObservation.confidence}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-lg border border-[#e3e0dd] bg-[#edebe9]/60 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#423d38]">
              Possible Explanation & Limitations
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-[#797067]">
              {selectedObservation.possibleExplanation}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.05em] text-[#423d38]">
              Data Sources
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedObservation.evidenceSources.map((src) => (
                <span
                  key={src}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#e3e0dd] bg-[#f3f4f6] px-3 py-1.5 text-xs font-medium text-[#423d38]"
                >
                  <CheckCircle2 size={12} className="text-[#00c758]" />
                  {src}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* All-Region Summary Table */}
      <div className="overflow-hidden rounded-[12px] border border-[#e3e0dd] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]">
        <div className="border-b border-[#e3e0dd] px-6 py-4">
          <h3 className="text-sm font-bold text-[#423d38]">
            Multi-Region Summary Table
          </h3>
          <p className="text-xs text-[#797067]">
            Click any row to load its full report above
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="h-12 bg-[#fe6e00]/5 text-xs font-semibold uppercase tracking-[0.05em] text-[#ff6b00]">
              <tr>
                <th className="px-4">Study Area</th>
                <th className="px-4">Domain</th>
                <th className="px-4">Detected Change</th>
                <th className="px-4">Confidence</th>
                <th className="px-4">Attribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e0dd]">
              {observations.map((obs) => (
                <tr
                  key={obs.id}
                  onClick={() => onSelectObservation(obs)}
                  className={`cursor-pointer transition hover:bg-[#fcfaf7] ${
                    obs.id === selectedObservation.id ? "bg-[#fe6e00]/5" : ""
                  }`}
                >
                  <td className="px-4 py-3 font-semibold text-[#423d38]">
                    {obs.name}
                    <span className="block text-xs font-normal text-[#797067]">
                      {obs.location}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold uppercase text-[#797067]">
                    {obs.domain}
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-[#fe6e00]">
                    {obs.affectedAreaKm2} {obs.metricUnit}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#797067]">
                    {obs.confidence}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-[#fef9c2] px-2.5 py-0.5 text-xs font-semibold text-[#874b00]">
                      {obs.causeStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

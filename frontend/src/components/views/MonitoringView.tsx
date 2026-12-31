"use client";

import { useState } from "react";
import {
  BellRing,
  CheckCircle2,
  ArrowUpRight,
  ShieldAlert,
  Plus,
} from "lucide-react";
import { RegionObservation } from "@/types/earth";

interface MonitoringViewProps {
  observations: RegionObservation[];
  onInspectRegion: (obs: RegionObservation) => void;
}

interface AlertRule {
  id: string;
  observationId: string;
  title: string;
  threshold: string;
  severity: "High" | "Moderate";
  enabled: boolean;
}

const INITIAL_ALERTS: AlertRule[] = [
  {
    id: "alert-forest",
    observationId: "sundarbans-north",
    title: "Significant vegetation-cover loss detected",
    threshold: "Threshold: > 10 km² change over 10 years",
    severity: "High",
    enabled: true,
  },
  {
    id: "alert-water",
    observationId: "aral-basin",
    title: "Surface water-body contraction",
    threshold: "Threshold: > 12 km² area reduction",
    severity: "High",
    enabled: true,
  },
  {
    id: "alert-urban",
    observationId: "bengaluru-periurban",
    title: "Rapid peri-urban land-use conversion",
    threshold: "Threshold: > 20 km² built-up expansion",
    severity: "Moderate",
    enabled: true,
  },
  {
    id: "alert-flood",
    observationId: "mekong-delta-coast",
    title: "Floodplain & shoreline extent expansion",
    threshold: "Threshold: > 25 km² seasonal inundation",
    severity: "High",
    enabled: true,
  },
];

/**
 * Alerts & Watch view for monitoring threshold-based environmental changes
 * and creating custom regional watch rules.
 */
export function MonitoringView({
  observations,
  onInspectRegion,
}: MonitoringViewProps) {
  const [alerts, setAlerts] = useState<AlertRule[]>(INITIAL_ALERTS);
  const [selectedObsId, setSelectedObsId] = useState<string>(
    observations[0]?.id ?? "sundarbans-north"
  );
  const [thresholdKm2, setThresholdKm2] = useState<string>("15");
  const [severity, setSeverity] = useState<"High" | "Moderate">("High");
  const [filterPriority, setFilterPriority] = useState<
    "all" | "High" | "Moderate"
  >("all");

  const toggleAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a))
    );
  };

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const obs = observations.find((o) => o.id === selectedObsId);
    if (!obs) return;

    const newRule: AlertRule = {
      id: `alert-${Date.now()}`,
      observationId: obs.id,
      title: `Custom watch: ${obs.name}`,
      threshold: `Threshold: > ${thresholdKm2 || "10"} km² surface change`,
      severity,
      enabled: true,
    };
    setAlerts((prev) => [newRule, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#fe6e00]">
          Alerts & Watch
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#423d38]">
          Environmental Watchlists & Change Triggers
        </h1>
        <p className="mt-1 text-sm text-[#797067]">
          Receive alerts when satellite observations cross your area-change thresholds.
        </p>
      </div>

      {/* Create Custom Watch Alert */}
      <form
        onSubmit={handleAddAlert}
        className="grid gap-3 rounded-[12px] border border-[#e3e0dd] bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)] md:grid-cols-4 md:items-end"
      >
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.05em] text-[#797067]">
            Study Region
          </label>
          <select
            value={selectedObsId}
            onChange={(e) => setSelectedObsId(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-[6px] border border-[#e3e0dd] bg-[#fcfaf7] px-3 text-sm text-[#423d38] outline-none focus:border-[#fe6e00]"
          >
            {observations.map((obs) => (
              <option key={obs.id} value={obs.id}>
                {obs.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.05em] text-[#797067]">
            Threshold (km²)
          </label>
          <input
            type="number"
            min={1}
            value={thresholdKm2}
            onChange={(e) => setThresholdKm2(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-[6px] border border-[#e3e0dd] bg-[#fcfaf7] px-3 text-sm text-[#423d38] outline-none focus:border-[#fe6e00]"
          />
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.05em] text-[#797067]">
            Priority
          </label>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value as "High" | "Moderate")}
            className="mt-1.5 h-10 w-full rounded-[6px] border border-[#e3e0dd] bg-[#fcfaf7] px-3 text-sm text-[#423d38] outline-none focus:border-[#fe6e00]"
          >
            <option value="High">High Priority</option>
            <option value="Moderate">Moderate Priority</option>
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-[6px] bg-[#fe6e00] px-4 text-sm font-medium text-white transition hover:bg-[#ff6b00]"
        >
          <Plus size={16} />
          Add Watch Rule
        </button>
      </form>

      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["all", "High", "Moderate"] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setFilterPriority(level)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                filterPriority === level
                  ? "border-[#fe6e00] bg-[#fe6e00] text-white"
                  : "border-[#e3e0dd] bg-white text-[#797067] hover:text-[#423d38]"
              }`}
            >
              {level === "all" ? "All Priorities" : `${level} Priority`}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-[#797067]">
          Showing{" "}
          {
            alerts.filter(
              (a) => filterPriority === "all" || a.severity === filterPriority
            ).length
          }{" "}
          of {alerts.length} rules
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {alerts
          .filter(
            (a) => filterPriority === "all" || a.severity === filterPriority
          )
          .map((alert) => {
          const obs = observations.find((o) => o.id === alert.observationId);
          return (
            <div
              key={alert.id}
              className="flex flex-col justify-between rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      alert.severity === "High"
                        ? "bg-[#fb2c36]/10 text-[#fb2c36]"
                        : "bg-[#fef9c2] text-[#874b00]"
                    }`}
                  >
                    <ShieldAlert size={12} />
                    {alert.severity} Priority
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleAlert(alert.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      alert.enabled
                        ? "bg-[#dcfce7] text-[#016630]"
                        : "bg-[#f3f4f6] text-[#364153]"
                    }`}
                  >
                    {alert.enabled ? "Active" : "Paused"}
                  </button>
                </div>

                <h3 className="mt-4 flex items-center gap-2 text-base font-bold text-[#423d38]">
                  <BellRing size={16} className="text-[#fe6e00]" />
                  {alert.title}
                </h3>
                <p className="mt-1 text-xs text-[#797067]">{alert.threshold}</p>

                {obs && (
                  <div className="mt-4 rounded-lg border border-[#e3e0dd] bg-[#fcfaf7] p-3.5 text-xs">
                    <div className="flex items-center justify-between text-[#423d38]">
                      <span className="font-semibold">{obs.name}</span>
                      <span className="font-bold text-[#fe6e00]">
                        {obs.affectedAreaKm2} km²
                      </span>
                    </div>
                    <p className="mt-1 text-[#797067]">
                      {obs.location} • {obs.period}
                    </p>
                  </div>
                )}
              </div>

              {obs && (
                <div className="mt-4 flex items-center justify-between border-t border-[#e3e0dd] pt-3">
                  <span className="flex items-center gap-1 text-xs text-[#797067]">
                    <CheckCircle2 size={13} className="text-[#00c758]" />
                    {obs.causeStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectRegion(obs)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#fe6e00] hover:underline"
                  >
                    Inspect on Map <ArrowUpRight size={14} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

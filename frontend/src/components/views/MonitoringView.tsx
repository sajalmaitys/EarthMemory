"use client";

import { useState } from "react";
import { BellRing, CheckCircle2, ArrowUpRight, ShieldAlert } from "lucide-react";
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
 * Alerts & Watch view for monitoring threshold-based environmental changes.
 */
export function MonitoringView({
  observations,
  onInspectRegion,
}: MonitoringViewProps) {
  const [alerts, setAlerts] = useState<AlertRule[]>(INITIAL_ALERTS);

  const toggleAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
          Alerts & Watch
        </p>
        <h1 className="mt-1 text-2xl font-bold text-white">
          Environmental Watchlists & Change Triggers
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Receive alerts when satellite observations cross your area-change thresholds.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {alerts.map((alert) => {
          const obs = observations.find((o) => o.id === alert.observationId);
          return (
            <div
              key={alert.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#101827] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      alert.severity === "High"
                        ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    }`}
                  >
                    <ShieldAlert size={12} />
                    {alert.severity} Priority
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleAlert(alert.id)}
                    className={`rounded-lg border px-3 py-1 text-xs font-medium transition ${
                      alert.enabled
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-white/10 bg-[#080D17] text-slate-400"
                    }`}
                  >
                    {alert.enabled ? "Active" : "Paused"}
                  </button>
                </div>

                <h3 className="mt-4 flex items-center gap-2 text-base font-semibold text-white">
                  <BellRing size={16} className="text-emerald-400" />
                  {alert.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{alert.threshold}</p>

                {obs && (
                  <div className="mt-4 rounded-xl border border-white/10 bg-[#080D17] p-3.5 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="font-medium">{obs.name}</span>
                      <span className="font-semibold text-emerald-400">
                        {obs.affectedAreaKm2} km²
                      </span>
                    </div>
                    <p className="mt-1 text-slate-500">
                      {obs.location} • {obs.period}
                    </p>
                  </div>
                )}
              </div>

              {obs && (
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    {obs.causeStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectRegion(obs)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:underline"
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

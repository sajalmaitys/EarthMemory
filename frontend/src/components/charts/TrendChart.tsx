"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { RegionObservation } from "@/types/earth";

interface TrendChartProps {
  observation: RegionObservation;
  accentColor: string;
}

/**
 * Displays the historical time-series (2015–2025) for the active region.
 */
export function TrendChart({ observation, accentColor }: TrendChartProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-white">
            Historical Change Trajectory ({observation.period})
          </h3>
          <p className="text-xs text-slate-400">
            {observation.metricLabel} in {observation.metricUnit} —{" "}
            {observation.name}
          </p>
        </div>
        <span className="rounded-lg border border-white/10 bg-[#080D17] px-3 py-1 text-xs text-slate-300">
          Unit: {observation.metricUnit}
        </span>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={observation.timeline}
            margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="earthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={accentColor} stopOpacity={0.35} />
                <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis
              dataKey="year"
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={["auto", "auto"]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#080D17",
                borderColor: "rgba(255,255,255,0.12)",
                borderRadius: "12px",
                color: "#f8fafc",
                fontSize: "12px",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={accentColor}
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#earthGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

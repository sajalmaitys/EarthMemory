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
    <div className="rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[#423d38]">
            Historical Change Trajectory ({observation.period})
          </h3>
          <p className="text-xs text-[#797067]">
            {observation.metricLabel} in {observation.metricUnit} —{" "}
            {observation.name}
          </p>
        </div>
        <span className="rounded-md border border-[#e3e0dd] bg-[#f3f4f6] px-3 py-1 font-mono text-xs text-[#423d38]">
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
                <stop offset="5%" stopColor={accentColor} stopOpacity={0.6} />
                <stop offset="95%" stopColor={accentColor} stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e3e0dd" />
            <XAxis
              dataKey="year"
              stroke="#797067"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#797067"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              domain={["auto", "auto"]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "#e3e0dd",
                borderRadius: "8px",
                color: "#423d38",
                fontSize: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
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

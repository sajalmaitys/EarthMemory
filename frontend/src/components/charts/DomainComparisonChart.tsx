"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { RegionObservation } from "@/types/earth";

interface DomainComparisonChartProps {
  observations: RegionObservation[];
  selectedId: string;
  onSelectObservation: (obs: RegionObservation) => void;
}

/**
 * Cross-region bar chart comparing total detected surface change (km²).
 */
export function DomainComparisonChart({
  observations,
  onSelectObservation,
}: DomainComparisonChartProps) {
  const data = observations.map((obs) => ({
    id: obs.id,
    name: obs.name.split(" ").slice(0, 2).join(" "),
    fullName: obs.name,
    area: obs.affectedAreaKm2,
    domain: obs.domain.toUpperCase(),
  }));

  return (
    <div className="rounded-[12px] border border-[#e3e0dd] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-[#423d38]">
            Cross-Region Change Comparison (km²)
          </h3>
          <p className="text-xs text-[#797067]">
            Detected surface change across active study areas (2015–2025)
          </p>
        </div>
        <span className="rounded-md border border-[#e3e0dd] bg-[#f3f4f6] px-3 py-1 font-mono text-xs text-[#423d38]">
          {observations.length} regions
        </span>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
            onClick={(state) => {
              const idx =
                typeof state?.activeTooltipIndex === "number"
                  ? state.activeTooltipIndex
                  : -1;
              if (idx >= 0 && observations[idx]) {
                onSelectObservation(observations[idx]);
              }
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e3e0dd" />
            <XAxis
              dataKey="name"
              stroke="#797067"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#797067"
              fontSize={12}
              tickLine={false}
              axisLine={false}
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
            <Bar
              dataKey="area"
              fill="rgba(254, 110, 0, 0.65)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

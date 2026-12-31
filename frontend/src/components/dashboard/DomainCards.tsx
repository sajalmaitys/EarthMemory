"use client";

import { Trees, Waves, Building2, CloudRain, ArrowUpRight } from "lucide-react";
import { DomainConfig, DomainId } from "@/types/earth";

interface DomainCardsProps {
  domains: DomainConfig[];
  activeDomain: DomainId | "all";
  onSelectDomain: (domain: DomainId) => void;
}

const iconMap: Record<DomainId, typeof Trees> = {
  forest: Trees,
  water: Waves,
  urban: Building2,
  flood: CloudRain,
};

export function DomainCards({
  domains,
  activeDomain,
  onSelectDomain,
}: DomainCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {domains.map((domain) => {
        const Icon = iconMap[domain.id];
        const isSelected = activeDomain === domain.id;

        return (
          <button
            key={domain.id}
            type="button"
            onClick={() => onSelectDomain(domain.id)}
            className={`group rounded-2xl border p-5 text-left transition ${
              isSelected
                ? "border-emerald-400/60 bg-[#132033] shadow-lg shadow-emerald-950/30"
                : "border-white/10 bg-[#101827] hover:border-white/20 hover:bg-[#141F32]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080D17]"
                style={{ color: domain.accentColor }}
              >
                <Icon size={20} />
              </div>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${domain.badgeClass}`}
              >
                {domain.totalChangeKm2}
              </span>
            </div>

            <h3 className="mt-4 text-base font-semibold text-white">
              {domain.title}
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-slate-400">
              {domain.description}
            </p>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
              <span>{domain.activeSites} monitored sites</span>
              <span className="flex items-center gap-1 font-medium text-emerald-400 group-hover:translate-x-0.5 transition">
                Focus <ArrowUpRight size={14} />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

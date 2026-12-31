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
            className={`group rounded-[12px] border bg-white p-6 text-left shadow-[0_1px_3px_rgba(0,0,0,0.10),0_1px_2px_rgba(0,0,0,0.06)] transition duration-200 ${
              isSelected
                ? "border-[#f97015] ring-2 ring-[#f97015]/25"
                : "border-[#e3e0dd] hover:border-[#d1d5dc]"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e3e0dd] bg-[#edebe9] text-[#fe6e00]">
                <Icon size={20} />
              </div>
              <span
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold tracking-[0.02em] ${domain.badgeClass}`}
              >
                {domain.totalChangeKm2}
              </span>
            </div>

            <h3 className="mt-4 text-base font-bold text-[#423d38]">
              {domain.title}
            </h3>
            <p className="mt-1.5 text-sm leading-5 text-[#797067]">
              {domain.description}
            </p>

            <div className="mt-4 flex items-center justify-between text-xs text-[#797067]">
              <span>{domain.activeSites} monitored sites</span>
              <span className="flex items-center gap-1 font-semibold text-[#fe6e00] transition group-hover:translate-x-0.5">
                Focus <ArrowUpRight size={14} />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

"use client";

import {
  Globe2,
  LayoutDashboard,
  Map,
  BellRing,
  FileText,
  Layers,
  Trees,
  Waves,
  Building2,
  CloudRain,
} from "lucide-react";
import { DomainId } from "@/types/earth";

export type NavSection = "overview" | "explorer" | "monitoring" | "reports";

interface SidebarProps {
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  activeDomain: DomainId | "all";
  onSelectDomain: (domain: DomainId | "all") => void;
}

const navItems: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "explorer", label: "Earth Explorer", icon: Map },
  { id: "monitoring", label: "Alerts & Watch", icon: BellRing },
  { id: "reports", label: "Earth Reports", icon: FileText },
];

const domainItems: { id: DomainId | "all"; label: string; icon: typeof Layers }[] = [
  { id: "all", label: "All Domains", icon: Layers },
  { id: "forest", label: "Forest & Vegetation", icon: Trees },
  { id: "water", label: "River & Lake", icon: Waves },
  { id: "urban", label: "Urban Expansion", icon: Building2 },
  { id: "flood", label: "Flood & Coastal", icon: CloudRain },
];

export function Sidebar({
  activeNav,
  onSelectNav,
  activeDomain,
  onSelectDomain,
}: SidebarProps) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-black/70 text-white backdrop-blur-[12px] lg:flex">
      {/* Brand header */}
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#fe6e00] text-white">
          <Globe2 size={20} />
        </div>
        <div>
          <span className="text-base font-bold tracking-tight text-white">
            EarthMemory
          </span>
          <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-white/60">
            Command Center
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4">
        <div>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.05em] text-white/50">
            Platform
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-bold transition duration-150 ${
                    isActive
                      ? "bg-[#fe6e00] text-white"
                      : "text-white/70 hover:bg-[#fe6e00] hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Shared domain filter */}
        <div>
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.05em] text-white/50">
            Monitoring Domains
          </p>
          <nav className="space-y-1">
            {domainItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeDomain === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectDomain(item.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-bold transition duration-150 ${
                    isActive
                      ? "bg-[#fe6e00] text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Status footer */}
      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-[#00c758]" />
            Unified System Active
          </div>
          <p className="mt-1 text-xs text-white/60">
            4 domains • Archive 2015–2025
          </p>
        </div>
      </div>
    </aside>
  );
}

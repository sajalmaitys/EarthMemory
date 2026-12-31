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
    <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#080D17] lg:flex">
      {/* Brand header */}
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <Globe2 size={22} />
        </div>
        <div>
          <span className="text-base font-semibold tracking-wide text-white">
            EarthMemory
          </span>
          <p className="text-[11px] uppercase tracking-widest text-slate-400">
            Planetary AI
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <div className="flex-1 space-y-8 overflow-y-auto px-4 py-6">
        <div>
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Shared domain filter */}
        <div>
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                    isActive
                      ? "bg-white/10 font-medium text-white"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  <Icon size={16} className={isActive ? "text-emerald-400" : ""} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Status footer */}
      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl border border-white/10 bg-[#0D1524] p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Unified System Active
          </div>
          <p className="mt-1 text-xs text-slate-400">
            4 domains • Sample archive 2015–2025
          </p>
        </div>
      </div>
    </aside>
  );
}

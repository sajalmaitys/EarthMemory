"use client";

import { Search, Bell, Globe2, Sparkles } from "lucide-react";

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function TopBar({ searchQuery, onSearchChange }: TopBarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#080D17]/90 px-4 backdrop-blur md:px-8">
      {/* Mobile brand + search */}
      <div className="flex flex-1 items-center gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <Globe2 className="text-emerald-400" size={24} />
          <span className="font-semibold text-white">EarthMemory</span>
        </div>

        <div className="relative w-full max-w-md">
          <Search
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search region, e.g. West Bengal, Mekong Delta..."
            className="w-full rounded-xl border border-white/10 bg-[#101827] py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emerald-400/50"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 sm:inline-flex">
          <Sparkles size={13} />
          Demo Mode
        </span>
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-xl border border-white/10 bg-[#101827] p-2 text-slate-400 transition hover:border-white/20 hover:text-white"
        >
          <Bell size={18} />
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/20 text-xs font-semibold text-emerald-300">
          EM
        </div>
      </div>
    </header>
  );
}

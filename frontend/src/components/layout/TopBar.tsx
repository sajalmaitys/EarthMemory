"use client";

import { Suspense, useState } from "react";
import { Search, Bell, Globe2, X, MapPin } from "lucide-react";
import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";
import { RegionObservation } from "@/types/earth";

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  results: RegionObservation[];
  onSelectResult: (obs: RegionObservation) => void;
}

export function TopBar({
  searchQuery,
  onSearchChange,
  results,
  onSelectResult,
}: TopBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const showDropdown = isFocused && searchQuery.trim().length > 0;

  const handleSelect = (obs: RegionObservation) => {
    onSelectResult(obs);
    setIsFocused(false);
  };

  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-black/70 px-4 text-white backdrop-blur-[12px]">
      {/* Mobile brand + shell search */}
      <div className="flex flex-1 items-center gap-4">
        <div className="flex items-center gap-2 lg:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#fe6e00] text-white">
            <Globe2 size={18} />
          </div>
          <span className="font-bold tracking-tight text-white">
            EarthMemory
          </span>
        </div>

        <div className="relative w-full max-w-md">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/50"
          />
          <input
            type="text"
            value={searchQuery}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results.length > 0) {
                e.preventDefault();
                handleSelect(results[0]);
              }
              if (e.key === "Escape") {
                onSearchChange("");
                setIsFocused(false);
              }
            }}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setIsFocused(true);
            }}
            placeholder="Search region, domain, or location (e.g. West Bengal, Urban)..."
            className="h-9 w-full rounded-[6px] border border-white/10 bg-white/10 pl-9 pr-8 text-sm text-white placeholder-white/50 outline-none transition focus:border-[#f97015] focus:ring-1 focus:ring-[#f97015]"
          />

          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X size={14} />
            </button>
          )}

          {/* Live search results dropdown */}
          {showDropdown && (
            <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-lg border border-[#e3e0dd] bg-white text-[#423d38] shadow-[0_20px_25px_rgba(0,0,0,0.10),0_8px_10px_rgba(0,0,0,0.04)]">
              {results.length > 0 ? (
                <ul className="max-h-64 divide-y divide-[#e3e0dd] overflow-y-auto">
                  {results.map((obs) => (
                    <li key={obs.id}>
                      <button
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          handleSelect(obs);
                        }}
                        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left transition hover:bg-[#fcfaf7]"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#423d38]">
                            {obs.name}
                          </p>
                          <p className="flex items-center gap-1 text-xs text-[#797067]">
                            <MapPin size={11} className="text-[#fe6e00]" />
                            {obs.location} • {obs.domain.toUpperCase()}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#fef9c2] px-2 py-0.5 text-xs font-semibold text-[#874b00]">
                          {obs.affectedAreaKm2} {obs.metricUnit}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 text-xs text-[#797067]">
                  No matching regions found for &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right actions + Clerk auth controls */}
      <div className="flex items-center gap-2.5">
        <span className="hidden rounded-full bg-[#fef9c2] px-2.5 py-1 text-xs font-semibold tracking-[0.05em] text-[#874b00] sm:inline-flex">
          MOCK TELEMETRY
        </span>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <Bell size={18} />
        </button>

        <Suspense fallback={<div className="h-9 w-20 rounded-md bg-white/10" />}>
          <Show when="signed-out">
            <div className="flex items-center gap-2">
              <SignInButton mode="modal">
                <button
                  type="button"
                  className="h-9 rounded-[6px] border border-white/15 px-3 text-xs font-semibold text-white/90 transition hover:bg-white/10 hover:text-white"
                >
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button
                  type="button"
                  className="h-9 rounded-[6px] bg-[#fe6e00] px-3 text-xs font-semibold text-white transition hover:bg-[#ff6b00]"
                >
                  Sign up
                </button>
              </SignUpButton>
            </div>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
        </Suspense>
      </div>
    </header>
  );
}

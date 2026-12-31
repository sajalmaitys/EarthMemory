"use client";

import { Suspense } from "react";
import { Search, Bell, Globe2 } from "lucide-react";
import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function TopBar({ searchQuery, onSearchChange }: TopBarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-black/70 px-4 text-white backdrop-blur-[12px]">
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
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search region, e.g. West Bengal, Mekong Delta..."
            className="h-9 w-full rounded-[6px] border border-white/10 bg-white/10 pl-9 pr-3 text-sm text-white placeholder-white/50 outline-none transition focus:border-[#f97015] focus:ring-1 focus:ring-[#f97015]"
          />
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

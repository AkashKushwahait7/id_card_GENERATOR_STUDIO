"use client";

import React, { useState, useEffect } from "react";
import { EVENT_CONFIG } from "@/config/event";
import { ExternalLink, Radio, Clock, MapPin } from "lucide-react";

export function HeaderBar() {
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1B4533] bg-[#0A1F16]/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Event Status & Live Clock */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-slate-300">
          <div className="flex items-center gap-1.5 rounded-full border border-[#28664D] bg-[#123326]/80 px-3 py-1 font-semibold text-[#FFCC00]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF007F] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF007F]"></span>
            </span>
            <Radio className="h-3.5 w-3.5 text-[#FF007F]" />
            <span>BUILDER STUDIO LIVE</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 border-l border-[#1B4533] pl-3 text-slate-400">
            <Clock className="h-3.5 w-3.5 text-[#E2B857]" />
            <span className="font-mono font-medium text-[#E2B857]">
              {timeString || "00:00:00 AM"} IST
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-400" />
            <span>{EVENT_CONFIG.location}</span>
            <span className="text-[#1B4533]">•</span>
            <span className="text-slate-300 font-semibold">{EVENT_CONFIG.dates}</span>
          </div>
        </div>

        {/* Right: Official Event CTA Link */}
        <div className="flex items-center gap-3">
          <a
            href={EVENT_CONFIG.officialSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-md border border-[#FFCC00]/40 bg-[#FFCC00]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FFCC00] hover:bg-[#FFCC00] hover:text-[#0A1F16] transition-all duration-200 shadow-[0_0_12px_rgba(255,204,0,0.15)]"
          >
            <span>CHECK HYPE</span>
            <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

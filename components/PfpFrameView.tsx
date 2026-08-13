"use client";

import React from "react";
import { EVENT_CONFIG } from "@/config/event";
import { User, Sparkles } from "lucide-react";

interface PfpFrameViewProps {
  name: string;
  role: string;
  croppedImage: string | null;
}

export function PfpFrameView({ name, role, croppedImage }: PfpFrameViewProps) {
  const displayName = name.trim() || "Ada Lovelace";
  const displayRole = role.trim() || "FULLSTACK BUILDER";

  return (
    <div
      id="pfp-frame-view"
      className="relative w-[360px] sm:w-[420px] h-[360px] sm:h-[420px] rounded-3xl bg-[#0D281D] border-2 border-[#FFCC00]/60 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(255,204,0,0.25)] overflow-hidden flex items-center justify-center p-4 select-none font-sans"
    >
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid opacity-40 pointer-events-none" />
      <div className="absolute inset-0 hologram-shimmer opacity-30 pointer-events-none" />

      {/* Main Avatar Circular Frame Container */}
      <div className="relative w-full h-full rounded-full border-4 border-[#FFCC00] p-2 flex items-center justify-center bg-[#0A1F16] shadow-[inset_0_0_25px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* Photo Image Circle */}
        <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-[#123326]">
          {croppedImage ? (
            <img
              src={croppedImage}
              alt={displayName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-500">
              <User className="h-16 w-16 text-[#1B4533] mb-1" />
              <span className="text-xs font-mono text-slate-400">UPLOAD PHOTO</span>
            </div>
          )}
        </div>

        {/* Tropical Neon Ring Overlay (Palm Vector Arc) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_0_12px_rgba(255,0,127,0.6)]"
          viewBox="0 0 200 200"
          fill="none"
        >
          {/* Outer Neon Glow Circle */}
          <circle
            cx="100"
            cy="100"
            r="96"
            stroke="#FF007F"
            strokeWidth="3"
            strokeDasharray="8 4"
            className="animate-spin-slow"
          />
          <circle
            cx="100"
            cy="100"
            r="92"
            stroke="#FFCC00"
            strokeWidth="1.5"
            opacity="0.8"
          />
        </svg>

        {/* Top Floating Badge Pill */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full border border-[#FFCC00] bg-[#0A1F16]/95 px-4 py-1 flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,204,0,0.4)]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF007F]" />
          <span className="font-mono text-[11px] font-extrabold text-[#FFCC00] uppercase tracking-wider">
            {EVENT_CONFIG.hashtag}
          </span>
        </div>

        {/* Bottom Curved Banner for Name & Event */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[85%] rounded-2xl border border-[#FF007F]/60 bg-[#0A1F16]/95 backdrop-blur-md px-4 py-2 text-center shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          <div className="font-display text-sm sm:text-base font-black text-slate-100 tracking-tight truncate leading-tight">
            {displayName}
          </div>
          <div className="flex items-center justify-center gap-2 mt-0.5">
            <span className="font-mono text-[10px] font-extrabold text-[#FFCC00] uppercase">
              {displayRole}
            </span>
            <span className="text-[#1B4533]">•</span>
            <span className="font-devanagari text-xs font-bold text-[#FF007F]">
              गोआ 2026
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

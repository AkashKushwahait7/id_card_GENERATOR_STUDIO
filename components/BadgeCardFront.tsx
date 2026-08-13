"use client";

import React from "react";
import { EVENT_CONFIG } from "@/config/event";
import { Sparkles, MapPin, Calendar, ShieldCheck, User } from "lucide-react";

interface BadgeCardFrontProps {
  name: string;
  role: string;
  team: string;
  serialId: string;
  croppedImage: string | null;
}

export function BadgeCardFront({
  name,
  role,
  team,
  serialId,
  croppedImage,
}: BadgeCardFrontProps) {
  const displayName = name.trim() || "Ada Lovelace";
  const displayRole = role.trim() || "FULLSTACK BUILDER";
  const displayTeam = team.trim();

  return (
    <div
      id="badge-card-front"
      className="relative w-[360px] sm:w-[400px] h-[560px] sm:h-[600px] rounded-3xl bg-[#08482A] border-2 border-[#FFCC00]/70 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(255,204,0,0.2)] overflow-hidden flex flex-col justify-between select-none text-slate-100 font-sans"
    >
      {/* Background Holographic Shimmer & Grid overlay */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 hologram-shimmer opacity-40 pointer-events-none" />

      {/* Lanyard Slot Cutout at Top */}
      <div className="relative pt-2 flex justify-center z-10">
        <div className="w-20 sm:w-24 h-4 rounded-full bg-slate-100 border border-slate-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]" />
      </div>

      {/* Card Header */}
      <div className="relative px-6 pt-3 pb-2 flex items-center justify-between border-b border-[#0D5C38] bg-[#063821]/80 backdrop-blur-sm z-10">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#E2B857] uppercase">
            <Sparkles className="h-3 w-3 text-[#FF007F]" />
            <span>OFFICIAL BUILDER PASS</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-black text-slate-100 tracking-tight leading-none">
            HACKER HOUSE
          </h2>
        </div>

        {/* Hindi "गोआ" script & Serial ID */}
        <div className="text-right">
          <div className="font-devanagari text-xl font-bold text-[#FF007F] neon-text-pink leading-none">
            गोआ
          </div>
          <div className="font-mono text-[11px] font-extrabold text-[#FFCC00] tracking-wider mt-0.5">
            {serialId}
          </div>
        </div>
      </div>

      {/* Main Center Photo Container */}
      <div className="relative px-6 py-4 flex flex-col items-center flex-1 justify-center z-10">
        {/* Cyber Frame Box around Photo */}
        <div className="relative group">
          {/* Glowing Outer Corner Brackets */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#FFCC00]" />
          <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#FFCC00]" />
          <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#FFCC00]" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#FFCC00]" />

          {/* Photo Box */}
          <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-[#0A1F16] border-2 border-[#FFCC00]/60 shadow-[0_0_25px_rgba(0,0,0,0.7)] flex items-center justify-center">
            {croppedImage ? (
              <img
                src={croppedImage}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-slate-500 p-4 text-center">
                <User className="h-12 w-12 text-[#0D5C38] mb-1" />
                <span className="text-xs font-mono text-slate-400">UPLOAD PHOTO</span>
              </div>
            )}
            {/* Hologram Foil Watermark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF007F]/10 via-transparent to-[#FFCC00]/10 pointer-events-none" />
          </div>
        </div>

        {/* Attendee Name & Role Overlay */}
        <div className="mt-4 text-center max-w-full px-2">
          <h3 className="font-display text-xl sm:text-2xl font-black text-slate-100 tracking-tight leading-tight drop-shadow truncate">
            {displayName}
          </h3>

          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#FFCC00] bg-[#FFCC00]/20 px-3 py-0.5 text-xs font-mono font-extrabold uppercase text-[#FFCC00] shadow-[0_0_10px_rgba(255,204,0,0.3)]">
            <span>{displayRole}</span>
          </div>

          {displayTeam && (
            <div className="mt-1 text-[11px] font-mono text-[#E2B857] uppercase tracking-wider">
              TEAM: <span className="text-slate-100 font-bold">{displayTeam}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="relative px-6 py-3 border-t border-[#0D5C38] bg-[#063821]/90 flex items-center justify-between font-mono z-10">
        {/* Event Dates & Location */}
        <div className="text-left text-[10px] space-y-0.5 text-slate-300">
          <div className="flex items-center gap-1 text-slate-100 font-semibold">
            <Calendar className="h-3 w-3 text-[#FFCC00]" />
            <span>{EVENT_CONFIG.dates}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#FF007F]" />
            <span>{EVENT_CONFIG.location}</span>
          </div>
        </div>

        {/* Holographic Verification Badge */}
        <div className="flex items-center gap-1 rounded-lg bg-[#08482A] border border-[#FFCC00]/60 px-2.5 py-1 text-[9px] font-bold text-[#FFCC00]">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          <span>VERIFIED BUILDER</span>
        </div>
      </div>

      {/* Bottom Yellow Footer Bar */}
      <div className="relative w-full py-2 bg-[#FFCC00] text-[#08482A] px-4 flex items-center justify-between font-display text-xs sm:text-sm font-black uppercase tracking-wider z-10">
        <span className="text-[#FF007F]">✳</span>
        <div className="flex items-center gap-2">
          <span>GOA, INDIA</span>
          <span>•</span>
          <span>28 - 31 OCT 2026</span>
        </div>
        <span className="text-[#FF007F]">✳</span>
      </div>
    </div>
  );
}

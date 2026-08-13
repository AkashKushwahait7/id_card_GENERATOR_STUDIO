"use client";

import React from "react";
import { EVENT_CONFIG } from "@/config/event";
import { QRCodeSVG } from "qrcode.react";
import {
  Contact2,
  HeartHandshake,
  VolumeX,
  Trash2,
  ShieldCheck,
} from "lucide-react";

interface BadgeCardBackProps {
  serialId: string;
}

export function BadgeCardBack({ serialId }: BadgeCardBackProps) {
  const displaySerial = serialId || "#GOA-2026-0313A";

  return (
    <div
      id="badge-card-back"
      className="relative w-[360px] sm:w-[400px] h-[560px] sm:h-[600px] rounded-3xl bg-[#08482A] border-2 border-[#FFCC00]/70 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(255,204,0,0.2)] overflow-hidden flex flex-col justify-between select-none text-slate-100 font-sans"
    >
      {/* Background Micro Grid / Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#0c5c36_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

      {/* 1. Lanyard Slot Hole Cutout at Top */}
      <div className="relative pt-2 flex justify-center z-10">
        <div className="w-20 sm:w-24 h-4 rounded-full bg-slate-100 border border-slate-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]" />
      </div>

      {/* 2. Top Header Title & Devanagari Script */}
      <div className="relative px-4 pt-1 pb-1 text-center z-10">
        <div className="relative inline-block">
          <h2 className="font-display text-2xl sm:text-3xl font-black text-[#FFCC00] tracking-tight uppercase leading-none drop-shadow-sm">
            HACKER <span className="inline-block w-8 sm:w-10"></span> HOUSE
          </h2>
          {/* Neon Pink "गोआ" Script Overlay in the center of HACKER HOUSE */}
          <span className="absolute left-1/2 -top-1 -translate-x-1/2 font-devanagari text-2xl sm:text-3xl font-bold text-[#FF007F] neon-text-pink rotate-[-5deg] drop-shadow-[0_0_12px_rgba(255,0,127,0.8)]">
            गोआ
          </span>
        </div>

        {/* Tagline */}
        <p className="mt-1 font-mono text-[9px] sm:text-[10px] font-extrabold tracking-widest text-[#FFCC00] uppercase">
          {EVENT_CONFIG.tagline}
        </p>

        {/* Small Floral Diamond Ornament */}
        <div className="mt-0.5 flex justify-center text-[#FFCC00] text-[10px]">
          ✳
        </div>
      </div>

      {/* 3. Middle Section: QR Code Card (Left) & SCAN ME Details (Right) */}
      <div className="relative px-4 py-1 flex items-center justify-between gap-3 z-10">
        {/* Left: White Card for QR Code & Barcode */}
        <div className="w-[150px] sm:w-[165px] rounded-2xl bg-white border-2 border-[#FFCC00] p-2 flex flex-col items-center justify-center shadow-lg text-slate-900">
          <div className="relative p-1 bg-white rounded-lg flex items-center justify-center">
            <QRCodeSVG
              value={EVENT_CONFIG.officialSiteUrl || "https://hackerhousegoa.xyz"}
              size={100}
              bgColor={"#FFFFFF"}
              fgColor={"#08482A"}
              level={"H"}
            />
            {/* Center Logo Overlay inside QR Code */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-[#08482A] border border-[#FFCC00] rounded px-1 py-0.5 text-center leading-none shadow">
                <div className="font-display text-[7px] font-black text-[#FFCC00]">
                  HACKER
                </div>
                <div className="font-devanagari text-[8px] font-bold text-[#FF007F] -my-0.5">
                  गोआ
                </div>
                <div className="font-display text-[7px] font-black text-[#FFCC00]">
                  HOUSE
                </div>
              </div>
            </div>
          </div>

          {/* Procedural Barcode Lines */}
          <div className="w-full mt-1.5 pt-1 border-t border-slate-200 flex flex-col items-center">
            <div className="flex items-center gap-[2px] h-3 w-full justify-center opacity-85">
              <span className="w-1 h-full bg-slate-900"></span>
              <span className="w-0.5 h-full bg-transparent"></span>
              <span className="w-1.5 h-full bg-slate-900"></span>
              <span className="w-0.5 h-full bg-slate-900"></span>
              <span className="w-2 h-full bg-slate-900"></span>
              <span className="w-0.5 h-full bg-transparent"></span>
              <span className="w-1 h-full bg-slate-900"></span>
              <span className="w-1.5 h-full bg-slate-900"></span>
              <span className="w-0.5 h-full bg-transparent"></span>
              <span className="w-2 h-full bg-slate-900"></span>
              <span className="w-1 h-full bg-slate-900"></span>
            </div>
            <span className="font-mono text-[8px] font-extrabold text-slate-800 tracking-wider mt-0.5">
              {displaySerial}
            </span>
          </div>
        </div>

        {/* Right: SCAN ME Info & Sun/Sea Vector Illustration */}
        <div className="flex-1 text-left flex flex-col justify-between py-1">
          <div>
            <div className="flex items-center gap-1 text-[#FFCC00] font-display text-xs sm:text-sm font-black uppercase tracking-wider">
              <span>✳</span>
              <span>SCAN ME</span>
              <span>✳</span>
            </div>
            <p className="mt-1 font-mono text-[8px] sm:text-[9px] text-slate-100 font-semibold leading-tight uppercase">
              SCAN THIS QR CODE FOR SCHEDULE, ANNOUNCEMENTS, UPDATES & IMPORTANT INFORMATION.
            </p>
          </div>

          {/* Rising Sun over Sea & Sailboat Vector Line-Art */}
          <div className="mt-2 relative w-full h-14">
            <svg
              viewBox="0 0 160 55"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Birds */}
              <path d="M120 12 Q125 7 130 12 Q135 7 140 12" stroke="#FFCC00" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M135 18 Q138 14 142 18 Q146 14 150 18" stroke="#FFCC00" strokeWidth="1.2" strokeLinecap="round" />

              {/* Sun Rays */}
              <circle cx="95" cy="36" r="14" fill="#FFCC00" />
              <line x1="95" y1="14" x2="95" y2="18" stroke="#FFCC00" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="78" y1="23" x2="82" y2="26" stroke="#FFCC00" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="112" y1="23" x2="108" y2="26" stroke="#FFCC00" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="72" y1="36" x2="76" y2="36" stroke="#FFCC00" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="118" y1="36" x2="114" y2="36" stroke="#FFCC00" strokeWidth="1.5" strokeLinecap="round" />

              {/* Sailboat */}
              <path d="M45 42 L55 24 L55 42 Z" fill="#FFFFFF" opacity="0.9" />
              <path d="M40 44 Q50 49 60 44 Z" fill="#FFCC00" />

              {/* Ocean Waves */}
              <path d="M10 44 Q 30 40, 50 44 T 90 44 T 130 44 T 155 44" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
              <path d="M20 49 Q 40 46, 60 49 T 100 49 T 140 49" stroke="#FFCC00" strokeWidth="1.2" fill="none" />
            </svg>
          </div>
        </div>
      </div>

      {/* 4. Traditional Floral Ribbon Band Divider */}
      <div className="relative w-full py-1 bg-[#063821] border-y border-[#FFCC00]/40 flex items-center justify-around text-xs text-[#FFCC00] select-none z-10">
        <span>🌸</span>
        <span>🌼</span>
        <span>🌸</span>
        <span>🌼</span>
        <span>🌸</span>
        <span>🌼</span>
        <span>🌸</span>
        <span>🌼</span>
        <span>🌸</span>
      </div>

      {/* 5. Rules & Regulations Section */}
      <div className="relative px-4 py-2 flex-1 flex flex-col justify-between z-10">
        {/* Rules Title Badge */}
        <div className="flex justify-center mb-1.5">
          <div className="rounded-full bg-[#FF007F] px-4 py-1 border border-[#FFCC00] shadow flex items-center gap-1.5 text-[10px] sm:text-xs font-display font-extrabold text-[#FFCC00] tracking-wider uppercase">
            <span>✳</span>
            <span>RULES & REGULATIONS</span>
            <span>✳</span>
          </div>
        </div>

        {/* Rules List (Left side) & Palm/Beach Art (Right side) */}
        <div className="grid grid-cols-12 gap-2 flex-1 items-start">
          {/* Rules List (8 Cols) */}
          <div className="col-span-8 space-y-1.5 font-mono text-[8px] sm:text-[9px] text-slate-100 font-medium leading-tight">
            {/* Rule 1 */}
            <div className="flex items-start gap-1.5 pb-1 border-b border-emerald-800/80">
              <Contact2 className="h-3 w-3 text-[#FFCC00] flex-shrink-0 mt-0.5" />
              <p>
                <strong className="text-[#FFCC00]">THIS ID CARD IS PERSONAL AND NON-TRANSFERABLE.</strong> ALWAYS WEAR IT DURING THE EVENT.
              </p>
            </div>

            {/* Rule 2 */}
            <div className="flex items-start gap-1.5 pb-1 border-b border-emerald-800/80">
              <HeartHandshake className="h-3 w-3 text-[#FFCC00] flex-shrink-0 mt-0.5" />
              <p>
                RESPECT EVERY HACKER. NO HATE, NO HARASSMENT, NO DISRESPECT.
              </p>
            </div>

            {/* Rule 3 */}
            <div className="flex items-start gap-1.5 pb-1 border-b border-emerald-800/80">
              <VolumeX className="h-3 w-3 text-[#FFCC00] flex-shrink-0 mt-0.5" />
              <p>
                MAINTAIN SILENCE IN SESSION ROOMS. KEEP THE VIBE FOCUSED.
              </p>
            </div>

            {/* Rule 4 */}
            <div className="flex items-start gap-1.5 pb-1 border-b border-emerald-800/80">
              <Trash2 className="h-3 w-3 text-[#FFCC00] flex-shrink-0 mt-0.5" />
              <p>
                KEEP THE VENUE CLEAN. USE DUSTBINS. LET'S LEAVE NO TRACE.
              </p>
            </div>

            {/* Rule 5 */}
            <div className="flex items-start gap-1.5">
              <ShieldCheck className="h-3 w-3 text-[#FFCC00] flex-shrink-0 mt-0.5" />
              <p>
                FOLLOW ALL SAFETY GUIDELINES. ORGANIZERS' DECISIONS ARE FINAL.
              </p>
            </div>
          </div>

          {/* Right Side Palm Tree & Beach Chair SVG Art (4 Cols) */}
          <div className="col-span-4 h-full relative flex flex-col justify-end items-end">
            <svg
              viewBox="0 0 100 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Palm Tree Leaves */}
              <path d="M75 90 Q85 30 50 15 Q70 40 73 90" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <path d="M75 90 Q60 30 20 25 Q55 45 72 90" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <path d="M75 90 Q90 40 98 45 Q85 55 75 90" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

              {/* Birds */}
              <path d="M15 15 Q20 10 25 15 Q30 10 35 15" stroke="#FFFFFF" strokeWidth="1" />

              {/* Beach Umbrella */}
              <path d="M45 80 Q65 60 85 80 Z" fill="#FF007F" />
              <path d="M55 75 Q65 60 75 75 Z" fill="#FFCC00" />
              <line x1="65" y1="80" x2="65" y2="105" stroke="#FFFFFF" strokeWidth="2" />

              {/* Lounge Chair */}
              <path d="M35 105 L50 95 L62 105" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="50" y1="95" x2="58" y2="85" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* Bottom Vector Art Banner: Beach Shack (Left), Walking Person (Center), Vespa Scooter (Right) */}
        <div className="relative w-full h-12 mt-1">
          <svg
            viewBox="0 0 320 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            {/* Beach Shack Left */}
            <rect x="10" y="20" width="45" height="20" fill="#0D5C38" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M5 20 L32 8 L60 20 Z" fill="#FF007F" stroke="#FFCC00" strokeWidth="1" />
            <rect x="12" y="10" width="30" height="6" fill="#FF007F" />
            <text x="14" y="15" fill="#FFFFFF" fontSize="5" fontFamily="sans-serif" fontWeight="bold">GOA BEACH</text>

            {/* Surfboard next to shack */}
            <path d="M3 40 Q2 22 7 22 Q12 22 11 40 Z" fill="#FFCC00" stroke="#FFFFFF" strokeWidth="1" />

            {/* Walking Person Center */}
            <circle cx="160" cy="22" r="3" fill="#FFFFFF" />
            <line x1="160" y1="25" x2="160" y2="34" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="160" y1="28" x2="154" y2="32" stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="160" y1="28" x2="166" y2="31" stroke="#FFFFFF" strokeWidth="1.2" />
            <line x1="160" y1="34" x2="155" y2="42" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="160" y1="34" x2="164" y2="42" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Red Vespa Scooter Right */}
            <g transform="translate(225, 12)">
              {/* Wheels */}
              <circle cx="12" cy="24" r="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
              <circle cx="48" cy="24" r="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />

              {/* Scooter Body */}
              <path d="M12 20 Q20 10 32 16 Q44 14 48 20 Q44 24 12 24 Z" fill="#FF007F" stroke="#FFFFFF" strokeWidth="1" />

              {/* Seat & Handlebars */}
              <path d="M22 14 Q30 12 36 14" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="12" y1="20" x2="10" y2="10" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="9" cy="9" r="2" fill="#FFCC00" />
            </g>

            {/* Shoreline Sand Line */}
            <line x1="0" y1="42" x2="320" y2="42" stroke="#FFFFFF" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      {/* 6. Bottom Yellow Footer Bar */}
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

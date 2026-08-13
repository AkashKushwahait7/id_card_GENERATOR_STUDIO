"use client";

import React from "react";
import { EVENT_CONFIG } from "@/config/event";
import { Sparkles, ArrowDown, Calendar, MapPin, Zap } from "lucide-react";

export function HeroSection() {
  const scrollToStudio = () => {
    const el = document.getElementById("generator-studio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-[#1B4533] bg-gradient-to-b from-[#0A1F16] via-[#0D281D] to-[#0A1F16] py-16 sm:py-24">
      {/* Background Cyber Grid & Radiant Glow */}
      <div className="absolute inset-0 cyber-grid opacity-40 pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FFCC00]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-[#FF007F]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Event Badge Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFCC00]/30 bg-[#123326]/90 px-4 py-1.5 text-xs font-mono font-medium text-[#FFCC00] backdrop-blur-md shadow-lg mb-8">
          <Sparkles className="h-4 w-4 text-[#FF007F] animate-pulse" />
          <span>OFFICIAL EVENT PASS GENERATOR</span>
          <span className="text-[#1B4533]">•</span>
          <span className="text-slate-300">{EVENT_CONFIG.hashtag}</span>
        </div>

        {/* Display Headline with Devanagari script overlay */}
        <div className="relative mx-auto max-w-4xl">
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight text-slate-100 drop-shadow-md leading-none">
            HACKER HOUSE
          </h1>

          {/* Hindi script "गोआ" calligraphic overlay */}
          <div className="relative -mt-4 sm:-mt-8 lg:-mt-10 flex justify-center">
            <span className="font-devanagari text-6xl sm:text-8xl lg:text-9xl font-bold text-[#FF007F] neon-text-pink rotate-[-4deg] inline-block drop-shadow-[0_0_25px_rgba(255,0,127,0.7)] select-none">
              गोआ
            </span>
            <span className="ml-3 self-end font-mono text-2xl sm:text-4xl font-extrabold text-[#FFCC00] tracking-widest pb-3">
              2026
            </span>
          </div>
        </div>

        {/* Inline Crisp Vector SVG Tropical Art (Palms, Sun Grid, Beach Waves) */}
        <div className="mx-auto my-8 max-w-md sm:max-w-xl opacity-90">
          <svg
            viewBox="0 0 600 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,204,0,0.2)]"
          >
            {/* Retro Sun Gradient Circle */}
            <circle cx="300" cy="70" r="45" fill="url(#sun-grad)" opacity="0.9" />
            
            {/* Sun Horizontal Grids */}
            <line x1="250" y1="70" x2="350" y2="70" stroke="#0A1F16" strokeWidth="2" />
            <line x1="252" y1="78" x2="348" y2="78" stroke="#0A1F16" strokeWidth="2.5" />
            <line x1="256" y1="86" x2="344" y2="86" stroke="#0A1F16" strokeWidth="3" />
            <line x1="262" y1="94" x2="338" y2="94" stroke="#0A1F16" strokeWidth="3.5" />

            {/* Left Palm Leaves */}
            <path
              d="M120 140 Q150 70 210 50 Q160 80 130 140 M120 140 Q130 50 170 30 Q145 65 125 140 M120 140 Q90 60 40 50 Q85 75 115 140"
              stroke="#E2B857"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Palm Trunk Left */}
            <path d="M120 140 Q125 100 130 65" stroke="#FFCC00" strokeWidth="3" strokeLinecap="round" />

            {/* Right Palm Leaves */}
            <path
              d="M480 140 Q450 70 390 50 Q440 80 470 140 M480 140 Q470 50 430 30 Q455 65 475 140 M480 140 Q510 60 560 50 Q515 75 485 140"
              stroke="#E2B857"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Palm Trunk Right */}
            <path d="M480 140 Q475 100 470 65" stroke="#FFCC00" strokeWidth="3" strokeLinecap="round" />

            {/* Waves */}
            <path
              d="M50 135 Q 120 120, 200 135 T 350 135 T 500 135 T 550 135"
              stroke="#FF007F"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M30 145 Q 100 130, 180 145 T 330 145 T 480 145 T 570 145"
              stroke="#FFCC00"
              strokeWidth="2"
              fill="none"
              opacity="0.7"
            />

            <defs>
              <linearGradient id="sun-grad" x1="300" y1="25" x2="300" y2="115" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFCC00" />
                <stop offset="0.7" stopColor="#FF007F" />
                <stop offset="1" stopColor="#0A1F16" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Tagline */}
        <p className="mx-auto max-w-2xl font-mono text-sm sm:text-lg font-bold tracking-widest text-[#E2B857] uppercase drop-shadow">
          "{EVENT_CONFIG.tagline}"
        </p>

        {/* Event Quick Meta Info */}
        <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-xs sm:text-sm font-mono text-slate-300">
          <div className="flex items-center gap-2 rounded-lg bg-[#123326]/60 border border-[#1B4533] px-3.5 py-1.5">
            <Calendar className="h-4 w-4 text-[#FFCC00]" />
            <span>{EVENT_CONFIG.dates}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#123326]/60 border border-[#1B4533] px-3.5 py-1.5">
            <MapPin className="h-4 w-4 text-[#FF007F]" />
            <span>{EVENT_CONFIG.venue}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-[#123326]/60 border border-[#1B4533] px-3.5 py-1.5">
            <Zap className="h-4 w-4 text-emerald-400" />
            <span>100% CLIENT-SIDE & FAST</span>
          </div>
        </div>

        {/* Main Yellow CTA Button */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={scrollToStudio}
            className="group relative inline-flex items-center gap-3 rounded-xl bg-[#FFCC00] px-8 py-4 text-base sm:text-lg font-mono font-extrabold uppercase text-[#0A1F16] shadow-[0_0_35px_rgba(255,204,0,0.4)] transition-all duration-300 hover:scale-105 hover:bg-yellow-300 active:scale-95 cursor-pointer"
          >
            <span>CREATE YOUR ID</span>
            <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

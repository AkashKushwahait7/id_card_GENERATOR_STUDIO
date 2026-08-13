import React from "react";
import { HeaderBar } from "@/components/HeaderBar";
import { HeroSection } from "@/components/HeroSection";
import { GeneratorStudio } from "@/components/GeneratorStudio";
import { EVENT_CONFIG } from "@/config/event";
import { Heart, Terminal, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A1F16] text-slate-100 flex flex-col justify-between selection:bg-[#FFCC00] selection:text-[#0A1F16]">
      {/* 1. Sticky Header Bar */}
      <HeaderBar />

      {/* 2. Hero / Landing Section */}
      <HeroSection />

      {/* 3. Generator Studio (Two-Column Interactive Generator) */}
      <GeneratorStudio />

      {/* 4. Footer */}
      <footer className="w-full border-t border-[#1B4533] bg-[#0A1F16] py-10 px-4 sm:px-6 lg:px-8 mt-16 font-mono text-xs text-slate-400">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#FFCC00]" />
            <span className="font-bold text-slate-200">
              {EVENT_CONFIG.name}
            </span>
            <span className="text-[#1B4533]">•</span>
            <span>{EVENT_CONFIG.dates}</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Built with</span>
            <Heart className="h-3.5 w-3.5 fill-[#FF007F] text-[#FF007F]" />
            <span>for Goan Builders & Hackers</span>
          </div>

          <div className="flex items-center gap-3 text-[#FFCC00]">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-bold">{EVENT_CONFIG.hashtag}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

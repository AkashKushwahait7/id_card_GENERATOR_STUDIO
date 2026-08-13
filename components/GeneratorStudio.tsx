"use client";

import React, { useState, useEffect } from "react";
import { ControlsPanel, BadgeFormat } from "@/components/ControlsPanel";
import { PreviewPanel } from "@/components/PreviewPanel";
import { generateSerialId } from "@/lib/cropImage";

export function GeneratorStudio() {
  const [format, setFormat] = useState<BadgeFormat>("ID_CARD");
  const [name, setName] = useState<string>("");
  const [role, setRole] = useState<string>("FULLSTACK");
  const [team, setTeam] = useState<string>("");
  const [serialId, setSerialId] = useState<string>("#GOA-2026-8899X");
  const [rawImage, setRawImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);

  // Generate random serial on initial mount
  useEffect(() => {
    setSerialId(generateSerialId());
  }, []);

  return (
    <section id="generator-studio" className="relative py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Studio Header Title */}
      <div className="mb-10 text-center">
        <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-slate-100 tracking-tight drop-shadow">
          GENERATOR STUDIO
        </h2>
        <p className="mt-2 font-mono text-sm sm:text-base text-[#E2B857]">
          Customize your official attendee details & export in 30 seconds
        </p>
      </div>

      {/* Two-Column Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Controls (5 cols on lg) */}
        <div className="lg:col-span-5 w-full">
          <ControlsPanel
            format={format}
            setFormat={setFormat}
            name={name}
            setName={setName}
            role={role}
            setRole={setRole}
            team={team}
            setTeam={setTeam}
            serialId={serialId}
            setSerialId={setSerialId}
            rawImage={rawImage}
            setRawImage={setRawImage}
            croppedImage={croppedImage}
            setCroppedImage={setCroppedImage}
          />
        </div>

        {/* Right Column: Live Preview & Export Suite (7 cols on lg) */}
        <div className="lg:col-span-7 w-full">
          <PreviewPanel
            format={format}
            name={name}
            role={role}
            team={team}
            serialId={serialId}
            croppedImage={croppedImage}
          />
        </div>
      </div>
    </section>
  );
}

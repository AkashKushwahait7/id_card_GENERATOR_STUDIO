"use client";

import React, { useState, useEffect } from "react";
import { EVENT_CONFIG } from "@/config/event";
import { BadgeCardFront } from "@/components/BadgeCardFront";
import { BadgeCardBack } from "@/components/BadgeCardBack";
import { PfpFrameView } from "@/components/PfpFrameView";
import { BadgeFormat } from "@/components/ControlsPanel";
import {
  Download,
  Share2,
  Repeat,
  Compass,
  CheckCircle,
  Loader2,
  Layers,
  Sparkles,
  Info,
} from "lucide-react";

interface PreviewPanelProps {
  format: BadgeFormat;
  name: string;
  role: string;
  team: string;
  serialId: string;
  croppedImage: string | null;
}

export function PreviewPanel({
  format,
  name,
  role,
  team,
  serialId,
  croppedImage,
}: PreviewPanelProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTiltEnabled, setIsTiltEnabled] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [showShareToast, setShowShareToast] = useState<boolean>(false);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsTiltEnabled(false);
    }
  }, []);

  // Handle Desktop Mouse Move 3D Tilt (Bounded to ±12°)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isTiltEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Convert cursor distance to degree (-12deg to +12deg)
    const rotateX = (y / (rect.height / 2)) * -12;
    const rotateY = (x / (rect.width / 2)) * 12;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Toggle card flip on clicking anywhere on the card
  const handleCardClick = () => {
    if (format === "ID_CARD") {
      setIsFlipped((prev) => !prev);
    }
    requestDeviceOrientation();
  };

  // Request Mobile Device Orientation permission (iOS Safari requirement)
  const requestDeviceOrientation = async () => {
    if (
      typeof window !== "undefined" &&
      typeof (DeviceOrientationEvent as any).requestPermission === "function"
    ) {
      try {
        const response = await (DeviceOrientationEvent as any).requestPermission();
        if (response === "granted") {
          window.addEventListener("deviceorientation", handleDeviceOrientation);
          setExportMessage("Device orientation enabled for 3D tilt!");
          setTimeout(() => setExportMessage(null), 3000);
        }
      } catch (e) {
        console.error("Orientation permission denied:", e);
      }
    }
  };

  const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
    if (!isTiltEnabled || !e.gamma || !e.beta) return;
    const rotateY = Math.min(Math.max(e.gamma / 3, -12), 12);
    const rotateX = Math.min(Math.max(e.beta / 3, -12), 12);
    setTilt({ x: rotateX, y: rotateY });
  };

  // Confetti helper
  const triggerConfetti = async () => {
    try {
      const confetti = (await import("canvas-confetti")).default;
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FFCC00", "#FF007F", "#E2B857", "#28664D"],
      });
    } catch (e) {
      console.error("Confetti error:", e);
    }
  };

  // Core PNG Export Handler using html-to-image (targets off-screen un-transformed nodes)
  const exportNodeToPng = async (nodeId: string, filename: string) => {
    const node = document.getElementById(nodeId);
    if (!node) {
      console.error(`Export target #${nodeId} not found`);
      return;
    }

    try {
      setIsExporting(true);
      setExportMessage("Rendering high-res pass image...");

      const htmlToImage = await import("html-to-image");
      const dataUrl = await htmlToImage.toPng(node, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#08482A",
      });

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();

      await triggerConfetti();
      setExportMessage("Exported successfully!");
      setTimeout(() => setExportMessage(null), 3000);
    } catch (err) {
      console.error("PNG export error:", err);
      setExportMessage("Export failed. Please retry.");
      setTimeout(() => setExportMessage(null), 3000);
    } finally {
      setIsExporting(false);
    }
  };

  // Both Sides Composite Stitched Export
  const exportBothSidesComposite = async () => {
    const frontNode = document.getElementById("export-card-front");
    const backNode = document.getElementById("export-card-back");

    if (!frontNode || !backNode) {
      console.error("Export composite nodes not found");
      return;
    }

    try {
      setIsExporting(true);
      setExportMessage("Stitching front & back sides...");

      const htmlToImage = await import("html-to-image");

      // Generate PNGs for front and back from clean off-screen nodes
      const frontDataUrl = await htmlToImage.toPng(frontNode, {
        pixelRatio: 2,
        cacheBust: true,
      });
      const backDataUrl = await htmlToImage.toPng(backNode, {
        pixelRatio: 2,
        cacheBust: true,
      });

      const frontImg = new Image();
      const backImg = new Image();

      await Promise.all([
        new Promise((res) => {
          frontImg.onload = res;
          frontImg.src = frontDataUrl;
        }),
        new Promise((res) => {
          backImg.onload = res;
          backImg.src = backDataUrl;
        }),
      ]);

      // Composite Canvas
      const gap = 40;
      const padding = 60;
      const width = frontImg.width + backImg.width + gap + padding * 2;
      const height = Math.max(frontImg.height, backImg.height) + padding * 2 + 100;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      // Dark Goan Gradient Backdrop
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#08482A");
      grad.addColorStop(0.5, "#063821");
      grad.addColorStop(1, "#08482A");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw Front & Back Images
      ctx.drawImage(frontImg, padding, padding);
      ctx.drawImage(backImg, padding + frontImg.width + gap, padding);

      // Draw Top Title & Hashtag Header
      ctx.fillStyle = "#FFCC00";
      ctx.font = "bold 32px monospace";
      ctx.textAlign = "center";
      ctx.fillText(
        `${EVENT_CONFIG.name.toUpperCase()} • BUILDER PASS`,
        width / 2,
        height - 60
      );

      ctx.fillStyle = "#E2B857";
      ctx.font = "22px monospace";
      ctx.fillText(
        `"#FrameInGoa • 28–31 OCT 2026 • GOA, INDIA"`,
        width / 2,
        height - 25
      );

      const compositeDataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `HackerHouseGoa_BothSides_${serialId}.png`;
      link.href = compositeDataUrl;
      link.click();

      await triggerConfetti();
      setExportMessage("Stitched pass exported!");
      setTimeout(() => setExportMessage(null), 3000);
    } catch (e) {
      console.error("Composite export error:", e);
      setExportMessage("Failed stitching sides.");
      setTimeout(() => setExportMessage(null), 3000);
    } finally {
      setIsExporting(false);
    }
  };

  // Viral X (Twitter) Share Flow
  const handleShareToX = async () => {
    const targetId =
      format === "PFP_FRAME"
        ? "export-pfp-frame"
        : isFlipped
        ? "export-card-back"
        : "export-card-front";

    await exportNodeToPng(targetId, `HackerHouseGoa_${serialId}.png`);

    const tweetText = encodeURIComponent(
      `Excited for ${EVENT_CONFIG.name} in Goa! 🌴✨ Here is my official Builder ID pass. See you at Arambol Beach! ${EVENT_CONFIG.hashtag} @HackerHouseGoa`
    );
    const intentUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;

    setShowShareToast(true);
    setTimeout(() => {
      window.open(intentUrl, "_blank");
    }, 800);
  };

  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl border border-[#1B4533] bg-[#123326]/90 p-5 sm:p-8 backdrop-blur-md shadow-2xl w-full text-slate-100 font-sans">
      {/* 1. Dedicated Off-Screen Export Targets (Prerequisites for pristine html-to-image exports) */}
      <div
        aria-hidden="true"
        className="fixed -top-[9999px] -left-[9999px] pointer-events-none opacity-100 flex gap-10"
      >
        <div id="export-card-front">
          <BadgeCardFront
            name={name}
            role={role}
            team={team}
            serialId={serialId}
            croppedImage={croppedImage}
          />
        </div>

        <div id="export-card-back">
          <BadgeCardBack serialId={serialId} />
        </div>

        <div id="export-pfp-frame">
          <PfpFrameView
            name={name}
            role={role}
            croppedImage={croppedImage}
          />
        </div>
      </div>

      {/* 2. On-Screen Preview Control Header Bar */}
      <div className="w-full flex items-center justify-between text-xs font-mono text-slate-300 border-b border-[#1B4533] pb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#FFCC00]" />
          <span className="font-bold text-[#E2B857]">REAL-TIME PREVIEW</span>
          {format === "ID_CARD" && (
            <span className="text-[10px] text-slate-400 font-normal hidden sm:inline">
              (Click card to flip 🔄)
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {format === "ID_CARD" && (
            <button
              type="button"
              onClick={() => setIsFlipped(!isFlipped)}
              className="flex items-center gap-1.5 rounded-lg border border-[#FF007F]/60 bg-[#FF007F]/20 px-3 py-1.5 font-bold text-[#FF007F] hover:bg-[#FF007F] hover:text-white transition-all cursor-pointer shadow-[0_0_10px_rgba(255,0,127,0.3)] active:scale-95"
            >
              <Repeat className="h-3.5 w-3.5" />
              <span>{isFlipped ? "SHOW FRONT" : "FLIP TO BACK"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsTiltEnabled(!isTiltEnabled)}
            title="Toggle 3D Mouse Tilt"
            className={`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 transition-all cursor-pointer ${
              isTiltEnabled
                ? "border-[#FFCC00] text-[#FFCC00] bg-[#FFCC00]/10"
                : "border-[#1B4533] text-slate-400 bg-[#0A1F16]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">3D TILT</span>
          </button>
        </div>
      </div>

      {/* 3. Main On-Screen Interactive 3D Card Display Container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
        title={format === "ID_CARD" ? "Click anywhere on card to flip 3D view" : undefined}
        className="relative my-4 flex items-center justify-center perspective-1000 cursor-pointer min-h-[420px] sm:min-h-[610px] w-full"
      >
        {format === "ID_CARD" ? (
          /* 3D Turning Card Wrapper */
          <div
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${
                (isFlipped ? 180 : 0) + tilt.y
              }deg)`,
              transition: "transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
            className="transform-style-3d relative w-[360px] sm:w-[400px] h-[560px] sm:h-[600px] select-none"
          >
            {/* Front Face Layer */}
            <div className="absolute inset-0 backface-hidden">
              <BadgeCardFront
                name={name}
                role={role}
                team={team}
                serialId={serialId}
                croppedImage={croppedImage}
              />
            </div>

            {/* Back Face Layer (Rotated 180deg inside 3D space) */}
            <div className="absolute inset-0 backface-hidden rotate-y-180">
              <BadgeCardBack serialId={serialId} />
            </div>
          </div>
        ) : (
          /* PFP Frame View */
          <div
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform 0.2s ease-out",
            }}
            className="transform-style-3d relative select-none"
          >
            <PfpFrameView
              name={name}
              role={role}
              croppedImage={croppedImage}
            />
          </div>
        )}
      </div>

      {/* Export Message Alert */}
      {exportMessage && (
        <div className="flex items-center gap-2 rounded-lg border border-[#FFCC00]/40 bg-[#0A1F16] px-4 py-2 text-xs font-mono text-[#FFCC00] animate-fade-in">
          {isExporting ? (
            <Loader2 className="h-4 w-4 animate-spin text-[#FFCC00]" />
          ) : (
            <CheckCircle className="h-4 w-4 text-emerald-400" />
          )}
          <span>{exportMessage}</span>
        </div>
      )}

      {/* X Share Toast Banner */}
      {showShareToast && (
        <div className="w-full rounded-xl border border-[#FF007F]/50 bg-[#0A1F16] p-3 text-xs font-mono text-slate-200 flex items-center justify-between gap-2 shadow-lg">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-[#FF007F] flex-shrink-0" />
            <span>Pass downloaded! Attach the downloaded PNG to your X tweet.</span>
          </div>
          <button
            onClick={() => setShowShareToast(false)}
            className="text-slate-400 hover:text-white"
          >
            ×
          </button>
        </div>
      )}

      {/* Export Suite Action Buttons */}
      <div className="w-full space-y-3 pt-2 font-mono">
        <div className="text-xs font-bold text-[#E2B857] uppercase tracking-wider text-center">
          EXPORT HIGH-RES DIGITAL PASS
        </div>

        {format === "ID_CARD" ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* Download Front */}
            <button
              disabled={isExporting}
              onClick={() =>
                exportNodeToPng(
                  "export-card-front",
                  `HackerHouseGoa_Front_${serialId}.png`
                )
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-[#0A1F16] border border-[#1B4533] py-3 px-4 text-xs font-extrabold uppercase text-slate-100 hover:border-[#FFCC00] hover:text-[#FFCC00] transition-all cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Download className="h-4 w-4 text-[#FFCC00]" />
              <span>📥 FRONT</span>
            </button>

            {/* Download Back */}
            <button
              disabled={isExporting}
              onClick={() =>
                exportNodeToPng(
                  "export-card-back",
                  `HackerHouseGoa_Back_${serialId}.png`
                )
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-[#0A1F16] border border-[#1B4533] py-3 px-4 text-xs font-extrabold uppercase text-slate-100 hover:border-[#FF007F] hover:text-[#FF007F] transition-all cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Download className="h-4 w-4 text-[#FF007F]" />
              <span>📥 BACK</span>
            </button>

            {/* Both Sides Composite */}
            <button
              disabled={isExporting}
              onClick={exportBothSidesComposite}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#123326] border border-[#28664D] py-3 px-4 text-xs font-extrabold uppercase text-[#E2B857] hover:border-[#E2B857] hover:bg-[#1B4533] transition-all cursor-pointer active:scale-95 disabled:opacity-50"
            >
              <Layers className="h-4 w-4 text-[#E2B857]" />
              <span>⚡ BOTH SIDES</span>
            </button>
          </div>
        ) : (
          /* Download PFP Frame */
          <button
            disabled={isExporting}
            onClick={() =>
              exportNodeToPng(
                "export-pfp-frame",
                `HackerHouseGoa_PFP_${serialId}.png`
              )
            }
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0A1F16] border border-[#FFCC00] py-3.5 px-4 text-xs font-extrabold uppercase text-[#FFCC00] hover:bg-[#FFCC00] hover:text-[#0A1F16] transition-all cursor-pointer active:scale-95 disabled:opacity-50 shadow-[0_0_15px_rgba(255,204,0,0.2)]"
          >
            <Download className="h-4 w-4" />
            <span>📥 EXPORT HIGH-RES PFP FRAME</span>
          </button>
        )}

        {/* Viral Share to X (Twitter) Button */}
        <button
          disabled={isExporting}
          onClick={handleShareToX}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#FFCC00] py-3.5 px-4 text-sm font-extrabold uppercase text-[#0A1F16] shadow-[0_0_25px_rgba(255,204,0,0.35)] hover:bg-yellow-300 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
        >
          <Share2 className="h-4 w-4" />
          <span>𝕏 SHARE TO X (#FrameInGoa)</span>
        </button>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { EVENT_CONFIG } from "@/config/event";
import getCroppedImg, { generateSerialId } from "@/lib/cropImage";
import {
  UploadCloud,
  RotateCcw,
  RotateCw,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  SlidersHorizontal,
  IdCard,
  UserCheck,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";

export type BadgeFormat = "ID_CARD" | "PFP_FRAME";

interface ControlsPanelProps {
  format: BadgeFormat;
  setFormat: (fmt: BadgeFormat) => void;
  name: string;
  setName: (val: string) => void;
  role: string;
  setRole: (val: string) => void;
  team: string;
  setTeam: (val: string) => void;
  serialId: string;
  setSerialId: (val: string) => void;
  rawImage: string | null;
  setRawImage: (url: string | null) => void;
  croppedImage: string | null;
  setCroppedImage: (url: string | null) => void;
}

export function ControlsPanel({
  format,
  setFormat,
  name,
  setName,
  role,
  setRole,
  team,
  setTeam,
  serialId,
  setSerialId,
  rawImage,
  setRawImage,
  setCroppedImage,
}: ControlsPanelProps) {
  const [isConvertingHeic, setIsConvertingHeic] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Cropper states
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  // Process file upload (JPG, PNG, WEBP, HEIC)
  const handleFileUpload = async (file: File) => {
    setUploadError(null);

    // Validation 1: Size limit 15MB
    if (file.size > 15 * 1024 * 1024) {
      setUploadError("File size exceeds 15MB. Please choose a smaller photo.");
      return;
    }

    const isHeic =
      file.name.toLowerCase().endsWith(".heic") ||
      file.type === "image/heic" ||
      file.type === "image/heif";

    let targetBlob: Blob = file;

    if (isHeic) {
      try {
        setIsConvertingHeic(true);
        const heic2any = (await import("heic2any")).default;
        const converted = await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality: 0.9,
        });

        targetBlob = Array.isArray(converted) ? converted[0] : converted;
      } catch (err) {
        console.error("HEIC conversion failed:", err);
        setUploadError("Failed to process HEIC file. Please upload JPG or PNG.");
        setIsConvertingHeic(false);
        return;
      } finally {
        setIsConvertingHeic(false);
      }
    }

    // Validation 2: Image MIME check
    if (!targetBlob.type.startsWith("image/") && !isHeic) {
      setUploadError("Invalid file type. Please upload a valid image (PNG, JPG, WEBP, HEIC).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setRawImage(reader.result as string);
      setZoom(1);
      setRotation(0);
    };
    reader.readAsDataURL(targetBlob);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const onCropCompleteHandler = useCallback(
    async (_croppedArea: any, pixelCrop: any) => {
      setCroppedAreaPixels(pixelCrop);
      if (rawImage && pixelCrop) {
        try {
          const cropped = await getCroppedImg(rawImage, pixelCrop, rotation);
          setCroppedImage(cropped);
        } catch (e) {
          console.error("Crop error:", e);
        }
      }
    },
    [rawImage, rotation, setCroppedImage]
  );

  const applyCropRotation = async (newRotation: number) => {
    setRotation(newRotation);
    if (rawImage && croppedAreaPixels) {
      try {
        const cropped = await getCroppedImg(rawImage, croppedAreaPixels, newRotation);
        setCroppedImage(cropped);
      } catch (e) {
        console.error("Rotation error:", e);
      }
    }
  };

  const resetCropper = () => {
    setZoom(1);
    setRotation(0);
    setCrop({ x: 0, y: 0 });
    if (rawImage && croppedAreaPixels) {
      getCroppedImg(rawImage, croppedAreaPixels, 0).then((res) => setCroppedImage(res));
    }
  };

  const reRollSerialId = () => {
    setSerialId(generateSerialId());
  };

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-[#1B4533] bg-[#123326]/90 p-5 sm:p-6 backdrop-blur-md shadow-2xl text-slate-100 font-sans">
      {/* 1. Format Switcher Tabs */}
      <div>
        <label className="block text-xs font-mono font-bold text-[#E2B857] uppercase tracking-wider mb-2">
          SELECT EXPORT FORMAT
        </label>
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#0A1F16] p-1.5 border border-[#1B4533]">
          <button
            onClick={() => setFormat("ID_CARD")}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 px-3 text-xs sm:text-sm font-mono font-extrabold uppercase transition-all duration-200 cursor-pointer ${
              format === "ID_CARD"
                ? "bg-[#FFCC00] text-[#0A1F16] shadow-[0_0_15px_rgba(255,204,0,0.3)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-[#123326]"
            }`}
          >
            <IdCard className="h-4 w-4" />
            <span>BUILDER ID CARD</span>
          </button>

          <button
            onClick={() => setFormat("PFP_FRAME")}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 px-3 text-xs sm:text-sm font-mono font-extrabold uppercase transition-all duration-200 cursor-pointer ${
              format === "PFP_FRAME"
                ? "bg-[#FF007F] text-slate-100 shadow-[0_0_15px_rgba(255,0,127,0.4)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-[#123326]"
            }`}
          >
            <UserCheck className="h-4 w-4" />
            <span>PFP FRAME</span>
          </button>
        </div>
      </div>

      {/* 2. Photo Upload & Cropper */}
      <div className="space-y-3">
        <label className="block text-xs font-mono font-bold text-[#E2B857] uppercase tracking-wider">
          ATTENDEE PHOTO (PNG, JPG, WEBP, HEIC)
        </label>

        {/* File Error Alert */}
        {uploadError && (
          <div className="flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-950/80 p-3 text-xs text-red-200">
            <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
            <span className="flex-1">{uploadError}</span>
            <button
              onClick={() => setUploadError(null)}
              className="text-slate-400 hover:text-white"
            >
              ×
            </button>
          </div>
        )}

        {/* HEIC Converting State */}
        {isConvertingHeic && (
          <div className="flex items-center justify-center gap-3 rounded-xl border border-[#FFCC00]/40 bg-[#0A1F16] p-6 text-sm font-mono text-[#FFCC00]">
            <Loader2 className="h-5 w-5 animate-spin text-[#FFCC00]" />
            <span>Converting HEIC photo... Please wait</span>
          </div>
        )}

        {/* Drag & Drop Upload Zone */}
        {!rawImage && !isConvertingHeic && (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="group relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#1B4533] bg-[#0A1F16]/80 p-8 text-center transition-all hover:border-[#FFCC00] hover:bg-[#0A1F16] cursor-pointer"
          >
            <input
              type="file"
              accept="image/png, image/jpeg, image/webp, image/heic, .heic"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileUpload(e.target.files[0]);
                }
              }}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <div className="rounded-full bg-[#123326] p-3 text-[#FFCC00] group-hover:scale-110 transition-transform">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-slate-200">
              Drag & drop photo here, or <span className="text-[#FFCC00] underline">browse</span>
            </p>
            <p className="mt-1 text-xs font-mono text-slate-400">
              Supports PNG, JPG, WEBP & iOS HEIC (Max 15MB)
            </p>
          </div>
        )}

        {/* Interactive Cropper Controls */}
        {rawImage && !isConvertingHeic && (
          <div className="rounded-xl border border-[#1B4533] bg-[#0A1F16] p-4 space-y-4">
            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-[#28664D]">
              <Cropper
                image={rawImage}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onRotationChange={setRotation}
                onCropComplete={onCropCompleteHandler}
              />
            </div>

            {/* Cropper Sliders & Action Buttons */}
            <div className="space-y-3 font-mono text-xs text-slate-300">
              {/* Zoom Slider */}
              <div className="flex items-center gap-3">
                <span className="w-16 font-bold text-[#E2B857]">ZOOM: {zoom.toFixed(2)}x</span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="flex-1 accent-[#FFCC00] cursor-pointer"
                />
              </div>

              {/* Rotation Slider */}
              <div className="flex items-center gap-3">
                <span className="w-16 font-bold text-[#E2B857]">ROTATE: {rotation}°</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={1}
                  value={rotation}
                  onChange={(e) => applyCropRotation(Number(e.target.value))}
                  className="flex-1 accent-[#FF007F] cursor-pointer"
                />
              </div>

              {/* Quick Rotation & Reset Buttons */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => applyCropRotation((rotation - 90 + 360) % 360)}
                    className="flex items-center gap-1 rounded bg-[#123326] border border-[#1B4533] px-2.5 py-1.5 hover:bg-[#1B4533] hover:text-[#FFCC00] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>-90°</span>
                  </button>

                  <button
                    onClick={() => applyCropRotation((rotation + 90) % 360)}
                    className="flex items-center gap-1 rounded bg-[#123326] border border-[#1B4533] px-2.5 py-1.5 hover:bg-[#1B4533] hover:text-[#FFCC00] transition-colors cursor-pointer"
                  >
                    <RotateCw className="h-3.5 w-3.5" />
                    <span>+90°</span>
                  </button>

                  <button
                    onClick={resetCropper}
                    className="flex items-center gap-1 rounded bg-[#123326] border border-[#1B4533] px-2.5 py-1.5 hover:bg-[#1B4533] hover:text-slate-100 transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    <span>RESET</span>
                  </button>
                </div>

                <label className="flex items-center gap-1 text-[#FFCC00] cursor-pointer hover:underline">
                  <ImageIcon className="h-3.5 w-3.5" />
                  <span>CHANGE</span>
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/webp, image/heic, .heic"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleFileUpload(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Badge Details Form */}
      <div className="space-y-4 font-mono">
        {/* Full Name */}
        <div>
          <div className="flex items-center justify-between mb-1 text-xs">
            <label className="font-bold text-[#E2B857] uppercase">FULL NAME</label>
            <span className="text-slate-400">{name.length}/32</span>
          </div>
          <input
            type="text"
            maxLength={32}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="w-full rounded-xl border border-[#1B4533] bg-[#0A1F16] px-3.5 py-2.5 text-sm font-sans text-slate-100 placeholder-slate-500 focus:border-[#FFCC00] focus:outline-none focus:ring-1 focus:ring-[#FFCC00]"
          />
        </div>

        {/* Role / Stack with Quick Pills */}
        <div>
          <label className="block text-xs font-bold text-[#E2B857] uppercase mb-1">
            ROLE / STACK
          </label>
          <input
            type="text"
            maxLength={28}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="FULLSTACK BUILDER"
            className="w-full rounded-xl border border-[#1B4533] bg-[#0A1F16] px-3.5 py-2.5 text-sm font-sans text-slate-100 placeholder-slate-500 focus:border-[#FFCC00] focus:outline-none focus:ring-1 focus:ring-[#FFCC00]"
          />

          {/* Quick Select Pills */}
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {EVENT_CONFIG.rolePresets.map((preset) => {
              const isActive = role.toUpperCase() === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRole(preset)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase transition-all cursor-pointer ${
                    isActive
                      ? "border border-[#FFCC00] bg-[#FFCC00] text-[#0A1F16] shadow-[0_0_10px_rgba(255,204,0,0.4)]"
                      : "border border-[#1B4533] bg-[#0A1F16] text-slate-400 hover:border-[#E2B857] hover:text-slate-200"
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Name */}
        <div>
          <div className="flex items-center justify-between mb-1 text-xs">
            <label className="font-bold text-[#E2B857] uppercase">
              TEAM NAME <span className="text-slate-500 font-normal">(OPTIONAL)</span>
            </label>
            <span className="text-slate-400">{team.length}/24</span>
          </div>
          <input
            type="text"
            maxLength={24}
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            placeholder="Superteam / GoaDAO"
            className="w-full rounded-xl border border-[#1B4533] bg-[#0A1F16] px-3.5 py-2.5 text-sm font-sans text-slate-100 placeholder-slate-500 focus:border-[#FFCC00] focus:outline-none focus:ring-1 focus:ring-[#FFCC00]"
          />
        </div>

        {/* Serial ID with Regenerate Button */}
        <div>
          <label className="block text-xs font-bold text-[#E2B857] uppercase mb-1">
            SERIAL ID
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-xl border border-[#1B4533] bg-[#0A1F16] px-3.5 py-2.5 font-mono text-sm font-bold text-[#FFCC00] tracking-wider">
              {serialId}
            </div>
            <button
              type="button"
              onClick={reRollSerialId}
              title="Regenerate Serial ID"
              className="rounded-xl border border-[#1B4533] bg-[#0A1F16] p-2.5 text-slate-300 hover:border-[#FFCC00] hover:text-[#FFCC00] transition-colors cursor-pointer"
            >
              <RefreshCw className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Upload,
  Download,
  RotateCcw,
  SlidersHorizontal,
  ShieldCheck,
  UserSquare2,
  Scissors,
  Info,
  FileImage,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const SHEET_WIDTH = 1800; // 6 inches @ 300 DPI
const SHEET_HEIGHT = 1200; // 4 inches @ 300 DPI
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB

type PhotoPresetId = "1inch" | "1.5inch" | "2inch" | "passport";

interface PhotoPreset {
  id: PhotoPresetId;
  label: string;
  sizeCmLabel: string;
  count: number;
  cols: number;
  rows: number;
  cellW: number;
  cellH: number;
  gapX: number;
  gapY: number;
}

const PHOTO_PRESETS: PhotoPreset[] = [
  {
    id: "1inch",
    label: "1 นิ้ว",
    sizeCmLabel: "2.5 × 3.25 ซม.",
    count: 12,
    cols: 4,
    rows: 3,
    cellW: 295,
    cellH: 384,
    gapX: 36,
    gapY: 16,
  },
  {
    id: "1.5inch",
    label: "1.5 นิ้ว (มาตรฐาน)",
    sizeCmLabel: "3.0 × 4.0 ซม.",
    count: 8,
    cols: 4,
    rows: 2,
    cellW: 354,
    cellH: 472,
    gapX: 36,
    gapY: 48,
  },
  {
    id: "2inch",
    label: "2 นิ้ว",
    sizeCmLabel: "4.0 × 5.0 ซม.",
    count: 6,
    cols: 3,
    rows: 2,
    cellW: 472,
    cellH: 590,
    gapX: 48,
    gapY: 8,
  },
  {
    id: "passport",
    label: "พาสปอร์ต / วีซ่า",
    sizeCmLabel: "3.5 × 4.5 ซม.",
    count: 8,
    cols: 4,
    rows: 2,
    cellW: 413,
    cellH: 531,
    gapX: 24,
    gapY: 36,
  },
];

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

/**
 * Draw a clean studio portrait silhouette into a target rectangle
 */
function drawSamplePortrait(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number
) {
  // Light blue ID-photo studio backdrop
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#DBEAFE");
  grad.addColorStop(1, "#BFDBFE");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle vignette
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.36, w * 0.44, 0, Math.PI * 2);
  ctx.fill();

  // Suit / shoulders
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 1.03, w * 0.46, h * 0.34, 0, Math.PI, 0);
  ctx.fill();

  // White shirt collar
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.moveTo(w * 0.38, h * 0.69);
  ctx.lineTo(w * 0.5, h * 0.87);
  ctx.lineTo(w * 0.62, h * 0.69);
  ctx.closePath();
  ctx.fill();

  // Tie
  ctx.fillStyle = "#0F766E";
  ctx.beginPath();
  ctx.moveTo(w * 0.47, h * 0.74);
  ctx.lineTo(w * 0.53, h * 0.74);
  ctx.lineTo(w * 0.52, h * 0.96);
  ctx.lineTo(w * 0.5, h * 1.0);
  ctx.lineTo(w * 0.48, h * 0.96);
  ctx.closePath();
  ctx.fill();

  // Neck
  ctx.fillStyle = "#E2B49A";
  ctx.fillRect(w * 0.43, h * 0.56, w * 0.14, h * 0.16);

  // Head oval
  ctx.fillStyle = "#F1C7AD";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.41, w * 0.19, h * 0.19, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair cap
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h * 0.33, w * 0.2, h * 0.14, 0, Math.PI, 0);
  ctx.fill();

  // Subtle demo watermark
  ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
  ctx.font = `600 ${Math.round(w * 0.065)}px "IBM Plex Sans Thai", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.fillText("ภาพตัวอย่างทดสอบ", w * 0.5, h * 0.96);
}

/**
 * Render cropped user photo (or sample portrait) into destination rect (dx, dy, dw, dh)
 */
function drawCroppedPhoto(
  ctx: CanvasRenderingContext2D,
  sourceImg: HTMLImageElement | null,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  zoomPct: number,
  offsetX: number,
  offsetY: number
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();

  if (!sourceImg) {
    ctx.translate(dx, dy);
    // Apply zoom & pan to sample portrait as well so sliders feel responsive immediately
    const scale = zoomPct / 100;
    const panX = (offsetX / 100) * dw * 0.45;
    const panY = (offsetY / 100) * dh * 0.45;
    ctx.translate(dw / 2 + panX, dh / 2 + panY);
    ctx.scale(scale, scale);
    ctx.translate(-dw / 2, -dh / 2);
    drawSamplePortrait(ctx, dw, dh);
    ctx.restore();
    return;
  }

  const imgRatio = sourceImg.naturalWidth / sourceImg.naturalHeight;
  const targetRatio = dw / dh;

  let baseDrawW = dw;
  let baseDrawH = dh;
  if (imgRatio > targetRatio) {
    baseDrawH = dh;
    baseDrawW = dh * imgRatio;
  } else {
    baseDrawW = dw;
    baseDrawH = dw / imgRatio;
  }

  const scale = zoomPct / 100;
  const finalW = baseDrawW * scale;
  const finalH = baseDrawH * scale;

  const panX = (offsetX / 100) * dw * 0.5;
  const panY = (offsetY / 100) * dh * 0.5;

  const drawX = dx + (dw - finalW) / 2 + panX;
  const drawY = dy + (dh - finalH) / 2 + panY;

  ctx.drawImage(sourceImg, drawX, drawY, finalW, finalH);
  ctx.restore();
}

export function IdPhotoClient() {
  const { showToast } = useToast();

  const cropCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sheetCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [presetId, setPresetId] = useState<PhotoPresetId>("1.5inch");
  const [uploadedImage, setUploadedImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const [zoom, setZoom] = useState<number>(100);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [showCropMarks, setShowCropMarks] = useState<boolean>(true);
  const [estimatedBytes, setEstimatedBytes] = useState<number | null>(null);

  const preset =
    PHOTO_PRESETS.find((p) => p.id === presetId) ?? PHOTO_PRESETS[1];

  const renderCanvases = useCallback(() => {
    // 1. Render single crop preview with Head & Eye-line guide
    const cropCanvas = cropCanvasRef.current;
    if (cropCanvas) {
      const cCtx = cropCanvas.getContext("2d");
      if (cCtx) {
        const previewW = 360;
        const previewH = Math.round(previewW * (preset.cellH / preset.cellW));
        cropCanvas.width = previewW;
        cropCanvas.height = previewH;

        cCtx.fillStyle = "#FFFFFF";
        cCtx.fillRect(0, 0, previewW, previewH);

        drawCroppedPhoto(
          cCtx,
          uploadedImage,
          0,
          0,
          previewW,
          previewH,
          zoom,
          offsetX,
          offsetY
        );

        // Draw Head-top & Eye-line dashed guides (preview only, never on output sheet)
        cCtx.save();
        cCtx.setLineDash([6, 5]);
        cCtx.lineWidth = 1.5;

        // Top of head guide (~14% from top)
        const headTopY = Math.round(previewH * 0.14);
        cCtx.strokeStyle = "rgba(15, 118, 110, 0.85)";
        cCtx.beginPath();
        cCtx.moveTo(0, headTopY);
        cCtx.lineTo(previewW, headTopY);
        cCtx.stroke();

        // Eye-line guide (~42% from top)
        const eyeLineY = Math.round(previewH * 0.42);
        cCtx.strokeStyle = "rgba(217, 119, 6, 0.9)";
        cCtx.beginPath();
        cCtx.moveTo(0, eyeLineY);
        cCtx.lineTo(previewW, eyeLineY);
        cCtx.stroke();

        // Center vertical guide
        cCtx.strokeStyle = "rgba(15, 118, 110, 0.45)";
        cCtx.beginPath();
        cCtx.moveTo(previewW / 2, 0);
        cCtx.lineTo(previewW / 2, previewH);
        cCtx.stroke();

        // Guide labels
        cCtx.setLineDash([]);
        cCtx.font = '600 12px "IBM Plex Sans Thai", sans-serif';
        cCtx.fillStyle = "rgba(15, 118, 110, 0.95)";
        cCtx.fillText("ระดับศีรษะ", 8, headTopY - 5);
        cCtx.fillStyle = "rgba(180, 83, 9, 0.95)";
        cCtx.fillText("แนวสายตา", 8, eyeLineY - 5);
        cCtx.restore();
      }
    }

    // 2. Render 4x6 inch (1800x1200 px) output sheet
    const sheetCanvas = sheetCanvasRef.current;
    if (sheetCanvas) {
      const sCtx = sheetCanvas.getContext("2d");
      if (sCtx) {
        sheetCanvas.width = SHEET_WIDTH;
        sheetCanvas.height = SHEET_HEIGHT;

        sCtx.fillStyle = "#FFFFFF";
        sCtx.fillRect(0, 0, SHEET_WIDTH, SHEET_HEIGHT);

        const totalGridW =
          preset.cols * preset.cellW + (preset.cols - 1) * preset.gapX;
        const totalGridH =
          preset.rows * preset.cellH + (preset.rows - 1) * preset.gapY;

        const startX = Math.round((SHEET_WIDTH - totalGridW) / 2);
        const startY = Math.round((SHEET_HEIGHT - totalGridH) / 2);

        for (let r = 0; r < preset.rows; r++) {
          for (let c = 0; c < preset.cols; c++) {
            const x = startX + c * (preset.cellW + preset.gapX);
            const y = startY + r * (preset.cellH + preset.gapY);

            drawCroppedPhoto(
              sCtx,
              uploadedImage,
              x,
              y,
              preset.cellW,
              preset.cellH,
              zoom,
              offsetX,
              offsetY
            );

            if (showCropMarks) {
              sCtx.save();
              sCtx.strokeStyle = "#94A3B8";
              sCtx.lineWidth = 1.5;
              sCtx.setLineDash([8, 6]);
              sCtx.strokeRect(x, y, preset.cellW, preset.cellH);
              sCtx.restore();
            }
          }
        }
      }
    }
  }, [preset, uploadedImage, zoom, offsetX, offsetY, showCropMarks]);

  useEffect(() => {
    renderCanvases();

    const sheetCanvas = sheetCanvasRef.current;
    if (!sheetCanvas) return;

    let cancelled = false;
    sheetCanvas.toBlob(
      (blob) => {
        if (!cancelled) {
          setEstimatedBytes(blob ? blob.size : null);
        }
      },
      "image/jpeg",
      0.92
    );

    return () => {
      cancelled = true;
    };
  }, [renderCanvases]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      showToast(
        "รองรับเฉพาะไฟล์รูปภาพ JPG, PNG หรือ WebP เท่านั้น (ไม่รองรับ SVG)",
        "warning"
      );
      e.target.value = "";
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      showToast(
        "ขนาดไฟล์เกิน 15 MB กรุณาเลือกรูปภาพที่มีขนาดเล็กลง",
        "warning"
      );
      e.target.value = "";
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      setUploadedImage(img);
      setFileName(file.name);
      setZoom(100);
      setOffsetX(0);
      setOffsetY(0);
      showToast("โหลดรูปภาพในเบราว์เซอร์เรียบร้อย (Zero Upload 100%)", "success");
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้ กรุณาลองไฟล์อื่น", "warning");
    };
    img.src = objectUrl;
  };

  const handleUseSample = () => {
    setUploadedImage(null);
    setFileName("");
    setZoom(100);
    setOffsetX(0);
    setOffsetY(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    showToast("สลับเป็นรูปตัวอย่างทดสอบแล้ว", "info");
  };

  const handleDownloadJpg = () => {
    const sheetCanvas = sheetCanvasRef.current;
    if (!sheetCanvas) return;

    sheetCanvas.toBlob(
      (blob) => {
        if (!blob) {
          showToast("ไม่สามารถสร้างไฟล์ JPG ได้ กรุณาลองใหม่อีกครั้ง", "warning");
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `krobprom-idphoto-${preset.id}-4x6-300dpi.jpg`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(
          `ดาวน์โหลดไฟล์ JPG 300 DPI (${formatFileSize(blob.size)}) สำเร็จแล้ว!`,
          "success"
        );
      },
      "image/jpeg",
      0.92
    );
  };

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="จัดรูปติดบัตรลงกระดาษ 4×6 นิ้ว (300 DPI)"
      description="จัดเรียงรูปติดบัตรขนาดมาตรฐานไทย 1 / 1.5 / 2 นิ้ว และพาสปอร์ต ลงกระดาษอัดรูปจัมโบ้ 4×6 นิ้ว (1800×1200 px) พร้อมเส้นนำสายตาและเส้นประรอยตัด ประมวลผลในเครื่องคุณ 100%"
      disclaimer="คำแนะนำร้านอัดรูป: นำไฟล์ที่ดาวน์โหลดไปสั่งอัดขนาด 4×6 นิ้ว (จัมโบ้) โดยแจ้งร้านว่า 'พิมพ์เต็มภาพไม่ต้องครอป (No Crop / Fit)' เพื่อให้ได้ขนาดรูปตรงมาตรฐานเซนติเมตร"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Controls & Single-Photo Crop Preview */}
        <div className="lg:col-span-5 space-y-5">
          {/* Preset Selector */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <UserSquare2 className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                1. เลือกขนาดรูปติดบัตร
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PHOTO_PRESETS.map((item) => {
                const active = item.id === presetId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPresetId(item.id)}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#99F6E4]"
                        : "border-[#E2E8F0] bg-white hover:border-[#99F6E4]"
                    }`}
                  >
                    <p
                      className={`text-sm font-bold ${
                        active ? "text-[#0F766E]" : "text-[#1E293B]"
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {item.sizeCmLabel} • ได้ {item.count} รูป
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload & Position Adjuster */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  2. อัปโหลดรูปและจัดตำแหน่งใบหน้า
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setZoom(100);
                  setOffsetX(0);
                  setOffsetY(0);
                }}
                className="text-xs font-semibold text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                รีเซ็ตตำแหน่ง
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
                id="id-photo-upload"
              />
              <label
                htmlFor="id-photo-upload"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                เลือกรูปถ่ายจากเครื่อง
              </label>

              <button
                type="button"
                onClick={handleUseSample}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ใช้รูปตัวอย่างทดสอบ
              </button>
            </div>

            {fileName && (
              <p className="text-xs text-[#0F766E] font-medium truncate">
                ไฟล์ในเครื่อง: {fileName}
              </p>
            )}

            {/* Single-photo crop guide canvas */}
            <div className="flex justify-center rounded-xl border border-[#E2E8F0] bg-slate-100 p-4">
              <canvas
                ref={cropCanvasRef}
                className="max-h-64 w-auto rounded-lg border border-slate-300 shadow-xs"
                aria-label="พรีวิวกรอบตัดรูปเดี่ยวพร้อมเส้นนำสายตา"
              />
            </div>

            {/* Sliders */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="id-zoom">ซูมภาพ</label>
                  <span className="text-[#0F766E]">{zoom}%</span>
                </div>
                <input
                  id="id-zoom"
                  type="range"
                  min={100}
                  max={250}
                  step={2}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <label htmlFor="id-pan-x">เลื่อนซ้าย-ขวา (X)</label>
                    <span className="text-[#0F766E]">{offsetX}%</span>
                  </div>
                  <input
                    id="id-pan-x"
                    type="range"
                    min={-100}
                    max={100}
                    step={2}
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <label htmlFor="id-pan-y">เลื่อนขึ้น-ลง (Y)</label>
                    <span className="text-[#0F766E]">{offsetY}%</span>
                  </div>
                  <input
                    id="id-pan-y"
                    type="range"
                    min={-100}
                    max={100}
                    step={2}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
              </div>

              {/* Crop marks switch */}
              <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
                <span
                  id="crop-marks-label"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1E293B]"
                >
                  <Scissors className="h-4 w-4 text-[#0F766E]" />
                  แสดงเส้นประรอยตัดรอบรูป (Crop Marks)
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showCropMarks}
                  aria-labelledby="crop-marks-label"
                  onClick={() => setShowCropMarks((v) => !v)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    showCropMarks ? "bg-[#0F766E]" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      showCropMarks ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 4x6 Sheet Preview & Download */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#1E293B]">
                  พรีวิวกระดาษอัดรูปจัมโบ้ 4×6 นิ้ว (1800 × 1200 px)
                </h2>
                <p className="text-xs text-slate-500">
                  ขนาด {preset.label} ({preset.sizeCmLabel}) • จัดเรียง{" "}
                  {preset.count} รูป ({preset.cols}×{preset.rows}) ความละเอียด 300 DPI
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                <ShieldCheck className="h-3 w-3" />
                Client-side 100%
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-slate-100 p-2">
              <canvas
                ref={sheetCanvasRef}
                className="keep-light block h-auto w-full rounded-lg shadow-xs bg-white"
                aria-label="พรีวิวแผ่นกระดาษ 4x6 นิ้วสำหรับสั่งอัดรูป"
              />
            </div>

            {/* File size + Download button */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <FileImage className="h-4 w-4 text-[#0F766E]" />
                <span>
                  ไฟล์ JPG 300 DPI (คุณภาพ 92%):{" "}
                  <strong className="text-[#1E293B]">
                    {estimatedBytes !== null
                      ? formatFileSize(estimatedBytes)
                      : "กำลังคำนวณ..."}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={handleDownloadJpg}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลดไฟล์ 4×6 (JPG 300 DPI)
              </button>
            </div>

            <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3.5 text-xs text-[#115E59] flex items-start gap-2.5">
              <Info className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
              <p className="leading-relaxed">
                <strong>ทิปส์สั่งอัดรูปให้ขนาดเป๊ะ:</strong> นำไฟล์ไปสั่งอัดขนาด 4×6 นิ้ว
                แบบเต็มภาพไม่ต้องครอป (No Crop / Fit) หากสั่งผ่านร้านออนไลน์หรือตู้พิมพ์ภาพ
                ให้ปิดโหมด Auto-Crop ก่อนสั่งพิมพ์
              </p>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Crop, Upload, Download, RotateCcw, SlidersHorizontal } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateAspectCrop } from "@/lib/mediaUtils";

type AspectPresetId = "1:1" | "4:5" | "16:9" | "9:16" | "3:2" | "free";
type OutputMime = "image/jpeg" | "image/png" | "image/webp";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 15 * 1024 * 1024;

const ASPECT_PRESETS: { id: AspectPresetId; label: string; rw: number; rh: number }[] = [
  { id: "1:1", label: "1:1 (IG / โปรไฟล์)", rw: 1, rh: 1 },
  { id: "4:5", label: "4:5 (IG แนวตั้ง)", rw: 4, rh: 5 },
  { id: "16:9", label: "16:9 (YouTube / ปก)", rw: 16, rh: 9 },
  { id: "9:16", label: "9:16 (Story / Reels)", rw: 9, rh: 16 },
  { id: "3:2", label: "3:2 (ภาพถ่าย)", rw: 3, rh: 2 },
  { id: "free", label: "Free (กำหนดเอง)", rw: 1, rh: 1 },
];

export function ImageCropperClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [preset, setPreset] = useState<AspectPresetId>("1:1");
  const [freeW, setFreeW] = useState<number>(4);
  const [freeH, setFreeH] = useState<number>(3);
  const [zoom, setZoom] = useState<number>(100);
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [format, setFormat] = useState<OutputMime>("image/jpeg");

  const activeRatio = (() => {
    if (preset === "free") {
      return { rw: Math.max(1, freeW), rh: Math.max(1, freeH) };
    }
    const found = ASPECT_PRESETS.find((p) => p.id === preset) ?? ASPECT_PRESETS[0];
    return { rw: found.rw, rh: found.rh };
  })();

  const renderCrop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const baseCrop = calculateAspectCrop(
      img.naturalWidth,
      img.naturalHeight,
      activeRatio.rw,
      activeRatio.rh
    );

    const outMax = 1200;
    const scaleDown = Math.min(1, outMax / Math.max(baseCrop.width, baseCrop.height));
    const outW = Math.max(1, Math.round(baseCrop.width * scaleDown));
    const outH = Math.max(1, Math.round(baseCrop.height * scaleDown));

    canvas.width = outW;
    canvas.height = outH;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, outW, outH);

    // Apply zoom & pan inside source crop
    const zoomFactor = Math.max(1, zoom / 100);
    const srcW = baseCrop.width / zoomFactor;
    const srcH = baseCrop.height / zoomFactor;
    const maxPanX = Math.max(0, (img.naturalWidth - srcW) / 2);
    const maxPanY = Math.max(0, (img.naturalHeight - srcH) / 2);

    const cx = img.naturalWidth / 2 + (offsetX / 100) * maxPanX;
    const cy = img.naturalHeight / 2 + (offsetY / 100) * maxPanY;
    const sx = Math.max(0, Math.min(img.naturalWidth - srcW, cx - srcW / 2));
    const sy = Math.max(0, Math.min(img.naturalHeight - srcH, cy - srcH / 2));

    ctx.drawImage(img, sx, sy, srcW, srcH, 0, 0, outW, outH);
  }, [img, activeRatio.rw, activeRatio.rh, zoom, offsetX, offsetY]);

  useEffect(() => {
    renderCrop();
  }, [renderCrop]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      showToast("รองรับเฉพาะ JPG, PNG หรือ WebP เท่านั้น (ไม่รับ SVG)", "warning");
      return;
    }
    if (file.size > MAX_BYTES) {
      showToast("ขนาดไฟล์เกิน 15 MB", "warning");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const el = new window.Image();
    el.onload = () => {
      URL.revokeObjectURL(objectUrl);
      setImg(el);
      setFileName(file.name);
      setZoom(100);
      setOffsetX(0);
      setOffsetY(0);
      showToast("โหลดรูปภาพเรียบร้อย (ประมวลผลในเครื่อง 100%)", "success");
    };
    el.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้", "warning");
    };
    el.src = objectUrl;
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !img) {
      showToast("กรุณาอัปโหลดรูปภาพก่อน", "warning");
      return;
    }
    const ext = format === "image/png" ? "png" : format === "image/webp" ? "webp" : "jpg";
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const base = fileName.replace(/\.[^.]+$/, "") || "cropped";
        link.download = `${base}-${preset.replace(":", "x")}.${ext}`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`ดาวน์โหลดรูป ${ext.toUpperCase()} เรียบร้อยแล้ว!`, "success");
      },
      format,
      format === "image/png" ? undefined : 0.92
    );
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ครอบรูปตามสัดส่วนโซเชียล"
      description="ครอปรูปภาพตามสัดส่วนมาตรฐาน 1:1, 4:5, 16:9, 9:16, 3:2 หรือกำหนดสัดส่วนเอง ปรับซูมและเลื่อนตำแหน่งได้แม่นยำ ส่งออก PNG / JPG / WebP ในเครื่อง 100%"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
                <Crop className="h-4 w-4 text-[#0F766E]" />
                <span>{fileName || "พรีวิวภาพที่ครอป"}</span>
              </div>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                id="crop-upload"
                className="hidden"
              />
              <label
                htmlFor="crop-upload"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                {img ? "เปลี่ยนรูปภาพ" : "เลือกรูปจากเครื่อง"}
              </label>
            </div>

            {!img ? (
              <label
                htmlFor="crop-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-12 text-center hover:border-[#0F766E] cursor-pointer"
              >
                <Crop className="h-10 w-10 text-slate-400" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกรูปภาพที่ต้องการครอบ
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  รองรับ JPG, PNG, WebP (≤ 15 MB) • ไม่อัปโหลดขึ้นเซิร์ฟเวอร์
                </p>
              </label>
            ) : (
              <div className="flex justify-center overflow-hidden rounded-xl border border-[#CBD5E1] bg-slate-100 p-3">
                <canvas
                  ref={canvasRef}
                  className="keep-light max-h-[28rem] w-auto max-w-full rounded-lg shadow-xs"
                  aria-label="พรีวิวภาพที่ครอบแล้ว"
                />
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  ตั้งค่าสัดส่วนและตำแหน่ง
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setZoom(100);
                  setOffsetX(0);
                  setOffsetY(0);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                รีเซ็ต
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {ASPECT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPreset(p.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                    preset === p.id
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {preset === "free" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    สัดส่วนกว้าง
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={freeW}
                    onChange={(e) => setFreeW(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    สัดส่วนสูง
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={freeH}
                    onChange={(e) => setFreeH(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="crop-zoom">ซูมภาพ</label>
                  <span className="text-[#0F766E]">{zoom}%</span>
                </div>
                <input
                  id="crop-zoom"
                  type="range"
                  min={100}
                  max={300}
                  step={5}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <label htmlFor="crop-x">เลื่อนซ้าย-ขวา</label>
                    <span className="text-[#0F766E]">{offsetX}%</span>
                  </div>
                  <input
                    id="crop-x"
                    type="range"
                    min={-100}
                    max={100}
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <label htmlFor="crop-y">เลื่อนขึ้น-ลง</label>
                    <span className="text-[#0F766E]">{offsetY}%</span>
                  </div>
                  <input
                    id="crop-y"
                    type="range"
                    min={-100}
                    max={100}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                รูปแบบไฟล์ส่งออก
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "image/jpeg", label: "JPG" },
                    { id: "image/png", label: "PNG" },
                    { id: "image/webp", label: "WebP" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                      format === opt.id
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              disabled={!img}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              ดาวน์โหลดรูปที่ครอบแล้ว
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

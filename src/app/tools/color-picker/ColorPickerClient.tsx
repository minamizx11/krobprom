"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Copy,
  ImagePlus,
  Palette,
  Pipette,
  Sparkles,
  Trash2,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { hexToRgb, rgbToHex, rgbToHsl } from "@/lib/mediaUtils";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function extractDominantColors(
  canvas: HTMLCanvasElement,
  count = 5
): RgbColor[] {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || canvas.width === 0 || canvas.height === 0) return [];

  // Downsample for fast quantization
  const sampleW = Math.min(120, canvas.width);
  const sampleH = Math.max(
    1,
    Math.round((canvas.height / canvas.width) * sampleW)
  );
  const off = document.createElement("canvas");
  off.width = sampleW;
  off.height = sampleH;
  const offCtx = off.getContext("2d", { willReadFrequently: true });
  if (!offCtx) return [];

  offCtx.drawImage(canvas, 0, 0, sampleW, sampleH);
  const data = offCtx.getImageData(0, 0, sampleW, sampleH).data;
  off.width = 0;
  off.height = 0;

  // Quantize into 24-step buckets
  const step = 24;
  const buckets = new Map<
    string,
    { rSum: number; gSum: number; bSum: number; count: number }
  >();

  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 128) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const key = `${Math.floor(r / step)},${Math.floor(g / step)},${Math.floor(
      b / step
    )}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.rSum += r;
      existing.gSum += g;
      existing.bSum += b;
      existing.count += 1;
    } else {
      buckets.set(key, { rSum: r, gSum: g, bSum: b, count: 1 });
    }
  }

  const sorted = Array.from(buckets.values())
    .sort((a, b) => b.count - a.count)
    .map((b) => ({
      r: Math.round(b.rSum / b.count),
      g: Math.round(b.gSum / b.count),
      b: Math.round(b.bSum / b.count),
    }));

  // Pick visually distinct colors
  const picked: RgbColor[] = [];
  const minDistSq = 48 * 48;

  for (const c of sorted) {
    const tooClose = picked.some((p) => {
      const dr = p.r - c.r;
      const dg = p.g - c.g;
      const db = p.b - c.b;
      return dr * dr + dg * dg + db * db < minDistSq;
    });
    if (!tooClose) {
      picked.push(c);
      if (picked.length >= count) break;
    }
  }

  // Fallback fill if image has fewer distinct clusters
  if (picked.length < count) {
    for (const c of sorted) {
      if (
        !picked.some((p) => p.r === c.r && p.g === c.g && p.b === c.b)
      ) {
        picked.push(c);
        if (picked.length >= count) break;
      }
    }
  }

  return picked;
}

function getContrastTextClass(rgb: RgbColor): string {
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.6 ? "text-slate-900" : "text-white";
}

export function ColorPickerClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [hasImage, setHasImage] = useState(false);
  const [fileName, setFileName] = useState("");
  const [imageDims, setImageDims] = useState<{ w: number; h: number } | null>(
    null
  );
  const [pickedColor, setPickedColor] = useState<RgbColor>({
    r: 15,
    g: 118,
    b: 110,
  });
  const [hexInput, setHexInput] = useState("#0F766E");
  const [palette, setPalette] = useState<RgbColor[]>([
    { r: 15, g: 118, b: 110 },
    { r: 217, g: 119, b: 6 },
    { r: 15, g: 23, b: 42 },
    { r: 240, g: 253, b: 250 },
    { r: 226, g: 232, b: 240 },
  ]);
  const [pickedMarker, setPickedMarker] = useState<{
    xPct: number;
    yPct: number;
  } | null>(null);

  const hex = useMemo(
    () => rgbToHex(pickedColor.r, pickedColor.g, pickedColor.b),
    [pickedColor]
  );
  const hsl = useMemo(
    () => rgbToHsl(pickedColor.r, pickedColor.g, pickedColor.b),
    [pickedColor]
  );
  const rgbString = `rgb(${pickedColor.r}, ${pickedColor.g}, ${pickedColor.b})`;
  const hslString = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

  const applyColor = useCallback((rgb: RgbColor) => {
    setPickedColor(rgb);
    setHexInput(rgbToHex(rgb.r, rgb.g, rgb.b));
  }, []);

  const copyText = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`คัดลอก ${label}: ${text} แล้ว`, "success");
      } catch {
        showToast("ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง", "warning");
      }
    },
    [showToast]
  );

  const drawImageToCanvas = useCallback((img: HTMLImageElement, name: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const maxDim = 1400;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const drawW = Math.max(1, Math.round(img.naturalWidth * scale));
    const drawH = Math.max(1, Math.round(img.naturalHeight * scale));

    canvas.width = drawW;
    canvas.height = drawH;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.clearRect(0, 0, drawW, drawH);
    ctx.drawImage(img, 0, 0, drawW, drawH);

    setHasImage(true);
    setFileName(name);
    setImageDims({ w: img.naturalWidth, h: img.naturalHeight });
    setPickedMarker(null);

    const dominant = extractDominantColors(canvas, 5);
    if (dominant.length > 0) {
      setPalette(dominant);
      applyColor(dominant[0]);
    }
  }, [applyColor]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      showToast("รองรับเฉพาะไฟล์ JPG, PNG หรือ WebP เท่านั้น", "warning");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      showToast("ไฟล์ใหญ่เกิน 15 MB กรุณาเลือกไฟล์ที่เล็กลง", "warning");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      drawImageToCanvas(img, file.name);
      showToast("โหลดภาพเรียบร้อย คลิกบนภาพเพื่อดูดสีได้เลย", "success");
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้", "warning");
    };
    img.src = objectUrl;
  };

  const handleLoadSample = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const w = 960;
    const h = 540;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // Paint scenic Thai sunset + Deep Teal water sample
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, "#1E3A8A");
    sky.addColorStop(0.55, "#EA580C");
    sky.addColorStop(1, "#FBBF24");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.62);

    // Sun
    ctx.beginPath();
    ctx.arc(w * 0.72, h * 0.34, 64, 0, Math.PI * 2);
    ctx.fillStyle = "#FEF3C7";
    ctx.fill();

    // Mountains
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.lineTo(w * 0.24, h * 0.38);
    ctx.lineTo(w * 0.48, h * 0.62);
    ctx.lineTo(w * 0.68, h * 0.44);
    ctx.lineTo(w, h * 0.62);
    ctx.closePath();
    ctx.fillStyle = "#115E59";
    ctx.fill();

    // Water
    const water = ctx.createLinearGradient(0, h * 0.62, 0, h);
    water.addColorStop(0, "#0F766E");
    water.addColorStop(1, "#0F172A");
    ctx.fillStyle = water;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    // Color chips strip at bottom
    const swatches = ["#0F766E", "#14B8A6", "#D97706", "#F59E0B", "#E11D48", "#3B82F6"];
    swatches.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(24 + i * 74, h - 76, 60, 52);
    });

    setHasImage(true);
    setFileName("sample-sunset-palette.png");
    setImageDims({ w, h });
    setPickedMarker(null);

    const dominant = extractDominantColors(canvas, 5);
    if (dominant.length > 0) {
      setPalette(dominant);
      applyColor(dominant[0]);
    }
    showToast("สร้างภาพตัวอย่างเรียบร้อย คลิกบนภาพเพื่อดูดสีได้เลย", "success");
  };

  const handleClearImage = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
    setHasImage(false);
    setFileName("");
    setImageDims(null);
    setPickedMarker(null);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !hasImage || canvas.width === 0 || canvas.height === 0) return;

    const rect = canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const px = Math.max(0, Math.min(canvas.width - 1, Math.floor(relX * canvas.width)));
    const py = Math.max(0, Math.min(canvas.height - 1, Math.floor(relY * canvas.height)));

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const pixel = ctx.getImageData(px, py, 1, 1).data;
    const rgb = { r: pixel[0], g: pixel[1], b: pixel[2] };
    applyColor(rgb);
    setPickedMarker({ xPct: relX * 100, yPct: relY * 100 });
    showToast(`ดูดสี ${rgbToHex(rgb.r, rgb.g, rgb.b)} แล้ว`, "info");
  };

  const handleHexInputChange = (value: string) => {
    setHexInput(value);
    const parsed = hexToRgb(value);
    if (parsed) {
      setPickedColor(parsed);
    }
  };

  const handleNativeColorChange = (value: string) => {
    const parsed = hexToRgb(value);
    if (parsed) {
      applyColor(parsed);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ดูดสีจากภาพ & แปลงโค้ดสี"
      description="คลิกดูดสีจากรูปภาพพร้อมสกัดพาเลตต์ 5 สีเด่น และแปลงโค้ด HEX / RGB / HSL ทันทีในเครื่อง"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Image Canvas Picker */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Pipette className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  พื้นที่ดูดสีจากรูปภาพ
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-teal-800"
                >
                  <ImagePlus className="h-4 w-4" />
                  อัปโหลดรูปภาพ
                </button>
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-2 text-xs font-medium text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                >
                  <Sparkles className="h-4 w-4" />
                  ใช้ภาพตัวอย่าง
                </button>
                {hasImage && (
                  <button
                    type="button"
                    onClick={handleClearImage}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    ล้างภาพ
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="keep-light relative overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50">
              {!hasImage && (
                <div className="flex min-h-[300px] flex-col items-center justify-center p-8 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Pipette className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    อัปโหลดรูปภาพ JPG / PNG / WebP หรือกด &ldquo;ใช้ภาพตัวอย่าง&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    คลิกตำแหน่งใดก็ได้บนภาพเพื่อดูดค่าสี HEX / RGB / HSL ทันที (ไม่ส่งไฟล์ออกนอกเครื่อง)
                  </p>
                </div>
              )}

              <div className={hasImage ? "relative w-full" : "hidden"}>
                <canvas
                  ref={canvasRef}
                  onClick={handleCanvasClick}
                  className="block max-h-[460px] w-full cursor-crosshair object-contain"
                />
                {pickedMarker && (
                  <span
                    style={{
                      left: `${pickedMarker.xPct}%`,
                      top: `${pickedMarker.yPct}%`,
                      backgroundColor: hex,
                    }}
                    className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md ring-2 ring-slate-900/60"
                  />
                )}
              </div>
            </div>

            {hasImage && imageDims && (
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                ไฟล์: <span className="font-medium text-slate-700 dark:text-slate-200">{fileName}</span> ({imageDims.w} × {imageDims.h} px) — คลิกจุดที่ต้องการบนภาพเพื่อดูดสี
              </p>
            )}
          </div>

          {/* Dominant Palette */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center gap-2">
              <Palette className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                พาเลตต์สีเด่น 5 สี {hasImage ? "(สกัดจากภาพ)" : "(ชุดสีตัวอย่าง)"}
              </h3>
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {palette.map((c, idx) => {
                const cHex = rgbToHex(c.r, c.g, c.b);
                return (
                  <button
                    key={`${cHex}-${idx}`}
                    type="button"
                    onClick={() => {
                      applyColor(c);
                      void copyText(cHex, "HEX");
                    }}
                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 text-left transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700"
                    title={`คลิกเลือกและคัดลอก ${cHex}`}
                  >
                    <div
                      className="h-14 w-full"
                      style={{ backgroundColor: cHex }}
                    />
                    <div className="bg-white px-2 py-1.5 text-center font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {cHex}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Color Swatch & Converter */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-slate-100">
              สีที่เลือก & แปลงโค้ดสี
            </h2>

            {/* Preview Swatch */}
            <div
              className={`mb-4 flex h-28 flex-col justify-between rounded-xl border border-slate-200 p-4 shadow-inner dark:border-slate-700 ${getContrastTextClass(
                pickedColor
              )}`}
              style={{ backgroundColor: hex }}
            >
              <span className="text-xs font-medium opacity-85">ตัวอย่างสีปัจจุบัน</span>
              <div className="flex items-end justify-between">
                <span className="font-mono text-2xl font-bold tracking-wide">
                  {hex}
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-black/20 px-2.5 py-1 text-xs font-medium backdrop-blur-sm hover:bg-black/30">
                  เลือกสีเอง
                  <input
                    type="color"
                    value={hex}
                    onChange={(e) => handleNativeColorChange(e.target.value)}
                    className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
            </div>

            {/* Manual HEX input */}
            <div className="mb-4">
              <label
                htmlFor="manual-hex-input"
                className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300"
              >
                พิมพ์รหัส HEX เพื่อแปลง (รองรับ #RGB หรือ #RRGGBB)
              </label>
              <input
                id="manual-hex-input"
                type="text"
                value={hexInput}
                onChange={(e) => handleHexInputChange(e.target.value)}
                placeholder="#0F766E"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            {/* Copyable Formats */}
            <div className="space-y-2.5">
              {[
                { label: "HEX", value: hex },
                { label: "RGB", value: rgbString },
                { label: "HSL", value: hslString },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {row.label}
                    </div>
                    <div className="font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                      {row.value}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(row.value, row.label)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    คัดลอก
                  </button>
                </div>
              ))}
            </div>

            {/* RGB Sliders */}
            <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                ปรับค่าสีแบบละเอียด (R / G / B)
              </p>
              {(
                [
                  { key: "r", label: "R (แดง)", accent: "accent-red-600" },
                  { key: "g", label: "G (เขียว)", accent: "accent-emerald-600" },
                  { key: "b", label: "B (น้ำเงิน)", accent: "accent-blue-600" },
                ] as const
              ).map((ch) => (
                <div key={ch.key} className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span>{ch.label}</span>
                    <span className="font-mono font-semibold">{pickedColor[ch.key]}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={255}
                    value={pickedColor[ch.key]}
                    onChange={(e) => {
                      const next = {
                        ...pickedColor,
                        [ch.key]: Number(e.target.value),
                      };
                      applyColor(next);
                    }}
                    className={`w-full cursor-pointer ${ch.accent}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

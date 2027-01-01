"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Grid3x3, ImagePlus, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { computeIgGridSlices, type IgGridSlice } from "@/lib/teenLifestyleCalc";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_BYTES = 15 * 1024 * 1024;

type GridPreset = "3x1" | "3x2" | "3x3";

const GRID_CONFIG: Record<GridPreset, { cols: number; rows: number; label: string }> = {
  "3x1": { cols: 3, rows: 1, label: "3 × 1 (3 รูปแนวนอน)" },
  "3x2": { cols: 3, rows: 2, label: "3 × 2 (6 รูป)" },
  "3x3": { cols: 3, rows: 3, label: "3 × 3 (9 รูปจัตุรัส)" },
};

export function IgGridSplitterClient() {
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourceName, setSourceName] = useState("");
  const [preset, setPreset] = useState<GridPreset>("3x3");

  const cfg = GRID_CONFIG[preset];
  const slices: IgGridSlice[] = sourceImg
    ? computeIgGridSlices(
        sourceImg.naturalWidth,
        sourceImg.naturalHeight,
        cfg.cols,
        cfg.rows
      )
    : [];

  // Draw preview with crop grid & posting order badges
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    if (!sourceImg) {
      canvas.width = 0;
      canvas.height = 0;
      return;
    }

    const maxW = 900;
    const scale = Math.min(1, maxW / sourceImg.naturalWidth);
    const drawW = Math.max(1, Math.round(sourceImg.naturalWidth * scale));
    const drawH = Math.max(1, Math.round(sourceImg.naturalHeight * scale));

    canvas.width = drawW;
    canvas.height = drawH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(sourceImg, 0, 0, drawW, drawH);

    // Dim outside crop area
    const currentSlices = computeIgGridSlices(
      sourceImg.naturalWidth,
      sourceImg.naturalHeight,
      cfg.cols,
      cfg.rows
    );
    if (currentSlices.length > 0) {
      const gx = currentSlices[0].x * scale;
      const gy = currentSlices[0].y * scale;
      const gw = currentSlices[0].size * cfg.cols * scale;
      const gh = currentSlices[0].size * cfg.rows * scale;

      ctx.fillStyle = "rgba(15, 23, 42, 0.55)";
      ctx.fillRect(0, 0, drawW, gy);
      ctx.fillRect(0, gy + gh, drawW, drawH - (gy + gh));
      ctx.fillRect(0, gy, gx, gh);
      ctx.fillRect(gx + gw, gy, drawW - (gx + gw), gh);

      // Draw cell borders & posting order numbers
      for (const s of currentSlices) {
        const sx = s.x * scale;
        const sy = s.y * scale;
        const sz = s.size * scale;

        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(sx, sy, sz, sz);

        // Badge in center
        const r = Math.max(16, Math.min(26, sz * 0.16));
        ctx.beginPath();
        ctx.arc(sx + sz / 2, sy + sz / 2, r, 0, Math.PI * 2);
        ctx.fillStyle = s.postOrder === 1 ? "#D97706" : "#0F766E";
        ctx.fill();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = `700 ${Math.round(r * 1.1)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(s.postOrder), sx + sz / 2, sy + sz / 2);
      }
    }
  }, [sourceImg, cfg.cols, cfg.rows]);

  useEffect(() => {
    const canvas = previewCanvasRef.current;
    return () => {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ALLOWED_TYPES.has(file.type)) {
      showToast("รองรับเฉพาะไฟล์ JPG, PNG หรือ WebP", "warning");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      showToast("ไฟล์ใหญ่เกิน 15 MB", "warning");
      return;
    }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      setSourceImg(img);
      setSourceName(file.name);
      showToast("โหลดรูปเรียบร้อย พร้อมตัดลง IG Grid แล้ว", "success");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้", "warning");
    };
    img.src = url;
  };

  const handleSampleImage = () => {
    const off = document.createElement("canvas");
    off.width = 1080;
    off.height = 1080;
    const ctx = off.getContext("2d");
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, "#0F766E");
    grad.addColorStop(0.5, "#14B8A6");
    grad.addColorStop(1, "#D97706");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "800 96px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KROBPROM", 540, 490);
    ctx.font = "600 48px sans-serif";
    ctx.fillText("IG GRID SAMPLE", 540, 595);

    const img = new Image();
    img.onload = () => {
      off.width = 0;
      off.height = 0;
      setSourceImg(img);
      setSourceName("sample-ig-grid.png");
      showToast("สร้างภาพตัวอย่างเรียบร้อย", "success");
    };
    img.src = off.toDataURL("image/png");
  };

  const downloadSlice = (slice: IgGridSlice) => {
    if (!sourceImg) return;
    const off = document.createElement("canvas");
    const outSize = Math.min(1080, slice.size);
    off.width = outSize;
    off.height = outSize;
    const ctx = off.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      sourceImg,
      slice.x,
      slice.y,
      slice.size,
      slice.size,
      0,
      0,
      outSize,
      outSize
    );

    off.toBlob((blob) => {
      off.width = 0;
      off.height = 0;
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ig-grid-post-${slice.postOrder}.png`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`ดาวน์โหลดช่องโพสต์ลำดับที่ ${slice.postOrder} แล้ว`, "success");
    }, "image/png");
  };

  const orderedForPosting = [...slices].sort((a, b) => a.postOrder - b.postOrder);

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ตัดรูปลง IG Grid (3×1 / 3×2 / 3×3)"
      description="ตัดภาพเดียวเป็นช่องสี่เหลี่ยมจัตุรัสลงโปรไฟล์ IG พร้อมหมายเลขบอกลำดับโพสต์ (ลงรูปที่ 1 ก่อน)"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Grid3x3 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  เลือกรูป & รูปแบบตาราง
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                >
                  <ImagePlus className="h-4 w-4" />
                  อัปโหลดรูป
                </button>
                <button
                  type="button"
                  onClick={handleSampleImage}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                >
                  <Sparkles className="h-4 w-4" />
                  ใช้ภาพตัวอย่าง
                </button>
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="mb-4 grid grid-cols-3 gap-2">
              {(Object.keys(GRID_CONFIG) as GridPreset[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setPreset(k)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    preset === k
                      ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                      : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  {GRID_CONFIG[k].label}
                </button>
              ))}
            </div>

            <div className="keep-light flex min-h-[280px] items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3">
              {!sourceImg ? (
                <p className="text-center text-xs text-slate-500">
                  อัปโหลดรูปภาพหรือกด &ldquo;ใช้ภาพตัวอย่าง&rdquo; เพื่อดูพรีวิวเส้นตัด IG Grid
                </p>
              ) : (
                <canvas
                  ref={previewCanvasRef}
                  className="max-h-[420px] max-w-full rounded-lg"
                />
              )}
            </div>
            {sourceName && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                ไฟล์: {sourceName} • วงกลมสีส้ม (#1) คือรูปที่ต้องโพสต์ลง IG เป็นรูปแรก
              </p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
            ดาวน์โหลดเรียงตามลำดับการโพสต์ ({orderedForPosting.length} ช่อง)
          </h3>
          {orderedForPosting.length === 0 ? (
            <p className="py-10 text-center text-xs text-slate-400">
              เมื่ออัปโหลดรูปแล้ว ปุ่มดาวน์โหลดแต่ละช่องจะปรากฏที่นี่
            </p>
          ) : (
            <div className="space-y-2">
              {orderedForPosting.map((s) => (
                <div
                  key={s.postOrder}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white ${
                        s.postOrder === 1 ? "bg-amber-600" : "bg-teal-700"
                      }`}
                    >
                      {s.postOrder}
                    </span>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-900 dark:text-slate-100">
                        โพสต์ลำดับที่ {s.postOrder}
                        {s.postOrder === 1 ? " (ลงก่อนสุด)" : ""}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        แถว {s.row + 1}, คอลัมน์ {s.col + 1} • {s.size}×{s.size} px
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadSlice(s)}
                    className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PNG
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

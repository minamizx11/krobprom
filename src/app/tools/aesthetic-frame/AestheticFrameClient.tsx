"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Frame, ImagePlus, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_BYTES = 15 * 1024 * 1024;

type FrameStyle = "polaroid" | "square-1-1" | "portrait-4-5";

export function AestheticFrameClient() {
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [frameStyle, setFrameStyle] = useState<FrameStyle>("polaroid");
  const [frameColor, setFrameColor] = useState("#FFFFFF");
  const [caption, setCaption] = useState("Bangkok Sunset Memories");
  const [dateLabel, setDateLabel] = useState("2027 • 01 • 01");
  const [exportFormat, setExportFormat] = useState<"image/png" | "image/jpeg">(
    "image/jpeg"
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const outW = 1080;
    const outH = frameStyle === "square-1-1" ? 1080 : 1350;
    canvas.width = outW;
    canvas.height = outH;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = frameColor;
    ctx.fillRect(0, 0, outW, outH);

    // Compute inner photo box
    let padTop = 70;
    let padSide = 70;
    let padBottom = 260;

    if (frameStyle === "square-1-1") {
      padTop = 80;
      padSide = 80;
      padBottom = 140;
    } else if (frameStyle === "portrait-4-5") {
      padTop = 80;
      padSide = 80;
      padBottom = 170;
    }

    const boxX = padSide;
    const boxY = padTop;
    const boxW = outW - padSide * 2;
    const boxH = outH - padTop - padBottom;

    if (sourceImg) {
      // Center-cover draw
      const imgRatio = sourceImg.naturalWidth / sourceImg.naturalHeight;
      const boxRatio = boxW / boxH;
      let sx = 0;
      let sy = 0;
      let sw = sourceImg.naturalWidth;
      let sh = sourceImg.naturalHeight;

      if (imgRatio > boxRatio) {
        sw = sourceImg.naturalHeight * boxRatio;
        sx = (sourceImg.naturalWidth - sw) / 2;
      } else {
        sh = sourceImg.naturalWidth / boxRatio;
        sy = (sourceImg.naturalHeight - sh) / 2;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(sourceImg, sx, sy, sw, sh, boxX, boxY, boxW, boxH);
    } else {
      // Placeholder scenic gradient
      const g = ctx.createLinearGradient(boxX, boxY, boxX + boxW, boxY + boxH);
      g.addColorStop(0, "#0F766E");
      g.addColorStop(1, "#F59E0B");
      ctx.fillStyle = g;
      ctx.fillRect(boxX, boxY, boxW, boxH);
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.font = "700 44px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("อัปโหลดรูปภาพของคุณ", boxX + boxW / 2, boxY + boxH / 2);
    }

    // Subtle photo inner border
    ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    // Caption & Date at bottom
    const isDarkFrame = frameColor === "#0F172A" || frameColor === "#1E293B";
    ctx.fillStyle = isDarkFrame ? "#F8FAFC" : "#1E293B";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const footerCenterY = boxY + boxH + padBottom / 2;
    if (caption.trim()) {
      ctx.font = "600 42px sans-serif";
      ctx.fillText(
        caption.trim(),
        outW / 2,
        dateLabel.trim() ? footerCenterY - 22 : footerCenterY,
        outW - 140
      );
    }
    if (dateLabel.trim()) {
      ctx.fillStyle = isDarkFrame ? "#94A3B8" : "#64748B";
      ctx.font = "500 28px monospace";
      ctx.fillText(
        dateLabel.trim(),
        outW / 2,
        caption.trim() ? footerCenterY + 34 : footerCenterY,
        outW - 140
      );
    }
  }, [sourceImg, frameStyle, frameColor, caption, dateLabel]);

  useEffect(() => {
    const canvas = canvasRef.current;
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
      showToast("โหลดรูปเข้ากรอบเรียบร้อย", "success");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("ไม่สามารถอ่านไฟล์รูปนี้ได้", "warning");
    };
    img.src = url;
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ext = exportFormat === "image/png" ? "png" : "jpg";
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `krobprom-${frameStyle}.${ext}`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`ดาวน์โหลดภาพกรอบ ${ext.toUpperCase()} แล้ว`, "success");
      },
      exportFormat,
      0.92
    );
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ใส่กรอบโพลารอยด์ & กรอบขาวลง IG"
      description="แต่งรูปกรอบโพลารอยด์หรือกรอบขาวมินิมอล 1:1 / 4:5 พร้อมใส่แคปชันและวันที่ด้านล่าง"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Frame className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                ปรับแต่งกรอบภาพ
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSourceImg(null)}
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              รีเซ็ตภาพ
            </button>
          </div>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
            >
              <ImagePlus className="h-4 w-4" />
              อัปโหลดรูปภาพ (JPG / PNG / WebP)
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                รูปแบบกรอบ
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "polaroid", label: "โพลารอยด์" },
                    { id: "square-1-1", label: "จัตุรัส 1:1" },
                    { id: "portrait-4-5", label: "แนวตั้ง 4:5" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setFrameStyle(s.id)}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                      frameStyle === s.id
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                สีพื้นกรอบ
              </label>
              <div className="flex items-center gap-2">
                {["#FFFFFF", "#FFFBEB", "#F1F5F9", "#FFE4E6", "#0F172A"].map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFrameColor(c)}
                      style={{ backgroundColor: c }}
                      className={`h-8 w-8 rounded-full border-2 ${
                        frameColor === c
                          ? "border-teal-600 ring-2 ring-teal-300"
                          : "border-slate-300"
                      }`}
                    />
                  )
                )}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                แคปชันด้านล่างกรอบ
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                วันที่ / สถานที่
              </label>
              <input
                type="text"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setExportFormat("image/jpeg")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                  exportFormat === "image/jpeg"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                JPG (ไฟล์เล็ก)
              </button>
              <button
                type="button"
                onClick={() => setExportFormat("image/png")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                  exportFormat === "image/png"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                PNG (คมชัดสูงสุด)
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              พรีวิวกรอบภาพพร้อมลง IG
            </h3>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
            >
              <Download className="h-4 w-4" />
              ดาวน์โหลดภาพ
            </button>
          </div>
          <div className="keep-light flex justify-center rounded-xl border border-slate-200 bg-slate-100 p-4">
            <canvas
              ref={canvasRef}
              className="max-h-[480px] w-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

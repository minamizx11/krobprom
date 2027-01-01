"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Upload,
  Download,
  RotateCcw,
  SlidersHorizontal,
  ShieldCheck,
  Image as ImageIcon,
  Check,
  FileImage,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const PURPOSE_PRESETS = [
  "ใช้สำหรับสมัครงานเท่านั้น",
  "ใช้สำหรับเปิดบัญชีธนาคารเท่านั้น",
  "ใช้สำหรับติดต่อราชการเท่านั้น",
  "ใช้สำหรับเช่าหอพักเท่านั้น",
];

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15 MB

type InkColor = "black" | "navy" | "red";
type ExportFormat = "jpeg" | "png";

const INK_COLORS: Record<InkColor, { label: string; rgb: string; hex: string }> = {
  black: { label: "ดำเข้ม", rgb: "15, 23, 42", hex: "#0F172A" },
  navy: { label: "น้ำเงินกรมท่า", rgb: "15, 58, 118", hex: "#0F3A76" },
  red: { label: "แดงเข้ม", rgb: "185, 28, 28", hex: "#B91C1C" },
};

function getTodayThaiDate(): string {
  const now = new Date();
  const months = [
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม",
  ];
  const day = now.getDate();
  const month = months[now.getMonth()];
  const buddhistYear = now.getFullYear() + 543;
  return `${day} ${month} ${buddhistYear}`;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function drawSampleThaiIdCard(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#E0F2FE");
  grad.addColorStop(0.5, "#F0FDFA");
  grad.addColorStop(1, "#DBEAFE");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.strokeStyle = "rgba(15, 118, 110, 0.08)";
  ctx.lineWidth = 2;
  for (let r = 80; r <= 520; r += 36) {
    ctx.beginPath();
    ctx.arc(w * 0.22, h * 0.55, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = "#94A3B8";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, w - 36, h - 36);

  ctx.fillStyle = "#0F766E";
  ctx.fillRect(18, 18, w - 36, 96);

  ctx.fillStyle = "#F0FDFA";
  ctx.beginPath();
  ctx.arc(92, 66, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0F766E";
  ctx.font = "bold 20px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ตัวอย่าง", 92, 66);

  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "left";
  ctx.font = "bold 32px sans-serif";
  ctx.fillText("บัตรตัวอย่างสำหรับทดสอบระบบ (SAMPLE ID CARD)", 142, 54);
  ctx.font = "18px sans-serif";
  ctx.fillStyle = "#CCFBF1";
  ctx.fillText(
    "ไม่ใช่บัตรประจำตัวประชาชนจริง — ใช้เพื่อทดสอบลายน้ำใน KrobProm เท่านั้น",
    142,
    86
  );

  ctx.fillStyle = "#F59E0B";
  ctx.fillRect(72, 165, 115, 86);
  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 165, 115, 86);
  ctx.beginPath();
  ctx.moveTo(72, 194);
  ctx.lineTo(187, 194);
  ctx.moveTo(72, 222);
  ctx.lineTo(187, 222);
  ctx.moveTo(115, 165);
  ctx.lineTo(115, 251);
  ctx.moveTo(145, 165);
  ctx.lineTo(145, 251);
  ctx.stroke();

  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 30px monospace";
  ctx.fillText("เลขประจำตัวตัวอย่าง  0-0000-00000-00-0", 225, 185);

  ctx.font = "bold 26px sans-serif";
  ctx.fillStyle = "#1E293B";
  ctx.fillText("ชื่อตัวและชื่อสกุล   นายครบพร้อม ใจดี (สมมติ)", 225, 250);

  ctx.font = "22px sans-serif";
  ctx.fillStyle = "#334155";
  ctx.fillText("Name   Mr. Krobprom Jaidee (Demo)", 225, 295);
  ctx.fillText("เกิดวันที่   1 ม.ค. 2535   (Date of Birth: 1 Jan 1992)", 225, 345);
  ctx.fillText("ศาสนา   -    หมู่โลหิต   -", 225, 390);
  ctx.fillText(
    "ที่อยู่   99/9 ถนนตัวอย่าง แขวงทดสอบ เขตจำลอง กรุงเทพมหานคร",
    72,
    460
  );

  ctx.font = "19px sans-serif";
  ctx.fillStyle = "#475569";
  ctx.fillText("วันออกบัตร: 1 ม.ค. 2566", 72, 540);
  ctx.fillText("วันหมดอายุ: 31 ธ.ค. 2574", 360, 540);

  ctx.fillStyle = "#CBD5E1";
  ctx.fillRect(w - 260, 210, 195, 245);
  ctx.strokeStyle = "#64748B";
  ctx.lineWidth = 2;
  ctx.strokeRect(w - 260, 210, 195, 245);

  ctx.fillStyle = "#64748B";
  ctx.beginPath();
  ctx.arc(w - 162, 300, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(w - 162, 435, 76, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = "#475569";
  ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ภาพตัวอย่าง", w - 162, 480);

  ctx.fillStyle = "#64748B";
  ctx.font = "16px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("DEMO TEMPLATE • FOR WATERMARK PREVIEW ONLY", 72, h - 48);
}

export function WatermarkClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [uploadedImage, setUploadedImage] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState<string>("");

  const [purpose, setPurpose] = useState<string>(PURPOSE_PRESETS[0]);
  const [certifierName, setCertifierName] = useState<string>("นายครบพร้อม ใจดี");
  const [thaiDate, setThaiDate] = useState<string>("");
  const [includeCertifiedCopy, setIncludeCertifiedCopy] = useState<boolean>(true);
  const [opacity, setOpacity] = useState<number>(68);
  const [grayscale, setGrayscale] = useState<boolean>(false);
  const [inkColor, setInkColor] = useState<InkColor>("black");
  const [showDoubleLines, setShowDoubleLines] = useState<boolean>(true);

  const [exportFormat, setExportFormat] = useState<ExportFormat>("jpeg");
  const [jpgQuality, setJpgQuality] = useState<number>(82);
  const [estimatedBytes, setEstimatedBytes] = useState<number | null>(null);

  // Auto-populate today's Thai date on client mount without hydration mismatch
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setThaiDate((prev) => (prev === "" ? getTodayThaiDate() : prev));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const maxWidth = 1280;
    let width = 1120;
    let height = 700;

    if (uploadedImage) {
      const ratio = uploadedImage.naturalWidth / uploadedImage.naturalHeight;
      width = Math.min(uploadedImage.naturalWidth, maxWidth);
      height = Math.round(width / ratio);
    }

    canvas.width = width;
    canvas.height = height;

    // Fill white background first (important when exporting JPEG from transparent PNGs)
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, width, height);

    // 1. Draw base card or uploaded image
    ctx.save();
    if (grayscale) {
      ctx.filter = "grayscale(100%) contrast(105%)";
    } else {
      ctx.filter = "none";
    }

    if (uploadedImage) {
      ctx.drawImage(uploadedImage, 0, 0, width, height);
    } else {
      drawSampleThaiIdCard(ctx, width, height);
    }
    ctx.restore();

    // 2. Draw diagonal watermark + double cross-out lines
    const alpha = Math.max(0.15, Math.min(1, opacity / 100));
    const colorRgb = INK_COLORS[inkColor].rgb;
    const scaleFactor = width / 1120;

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.rotate((-24 * Math.PI) / 180);

    const diagonalLength = Math.hypot(width, height) * 0.85;
    const maxTextWidth = diagonalLength * 0.72;
    const bandHalfHeight = 98 * scaleFactor;

    if (showDoubleLines) {
      ctx.strokeStyle = `rgba(${colorRgb}, ${alpha})`;
      ctx.lineWidth = Math.max(3, 5 * scaleFactor);

      ctx.beginPath();
      ctx.moveTo(-diagonalLength / 2, -bandHalfHeight);
      ctx.lineTo(diagonalLength / 2, -bandHalfHeight);
      ctx.moveTo(-diagonalLength / 2, -bandHalfHeight - 10 * scaleFactor);
      ctx.lineTo(diagonalLength / 2, -bandHalfHeight - 10 * scaleFactor);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-diagonalLength / 2, bandHalfHeight);
      ctx.lineTo(diagonalLength / 2, bandHalfHeight);
      ctx.moveTo(-diagonalLength / 2, bandHalfHeight + 10 * scaleFactor);
      ctx.lineTo(diagonalLength / 2, bandHalfHeight + 10 * scaleFactor);
      ctx.stroke();
    }

    // Translucent band behind text
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.45, alpha * 0.4)})`;
    ctx.fillRect(
      -diagonalLength / 2,
      -bandHalfHeight + 2,
      diagonalLength,
      bandHalfHeight * 2 - 4
    );

    ctx.fillStyle = `rgba(${colorRgb}, ${alpha})`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Main Purpose Text (bounded by maxTextWidth)
    const mainFontSize = Math.round(38 * scaleFactor);
    ctx.font = `700 ${mainFontSize}px "IBM Plex Sans Thai", "Inter", sans-serif`;
    const mainText = purpose.trim() || "ใช้สำหรับยื่นเอกสารเท่านั้น";
    ctx.fillText(mainText, 0, -28 * scaleFactor, maxTextWidth);

    // Certified copy + Date (bounded by maxTextWidth)
    const subFontSize = Math.round(24 * scaleFactor);
    ctx.font = `600 ${subFontSize}px "IBM Plex Sans Thai", "Inter", sans-serif`;
    const certifiedPrefix = includeCertifiedCopy ? "สำเนาถูกต้อง" : "";
    const datePart = thaiDate.trim() ? `วันที่ ${thaiDate.trim()}` : "";
    const subLine = [certifiedPrefix, datePart].filter(Boolean).join("  •  ");
    if (subLine) {
      ctx.fillText(subLine, 0, 22 * scaleFactor, maxTextWidth);
    }

    // Certifier Name (bounded by maxTextWidth)
    if (certifierName.trim()) {
      const nameFontSize = Math.round(22 * scaleFactor);
      ctx.font = `600 ${nameFontSize}px "IBM Plex Sans Thai", "Inter", sans-serif`;
      ctx.fillText(
        `ลงชื่อ (${certifierName.trim()})`,
        0,
        62 * scaleFactor,
        maxTextWidth
      );
    }

    // Micro-watermarks (bounded by maxTextWidth)
    ctx.fillStyle = `rgba(${colorRgb}, ${alpha * 0.22})`;
    ctx.font = `600 ${Math.round(18 * scaleFactor)}px "IBM Plex Sans Thai", sans-serif`;
    ctx.fillText(mainText, 0, -bandHalfHeight - 52 * scaleFactor, maxTextWidth);
    ctx.fillText(mainText, 0, bandHalfHeight + 54 * scaleFactor, maxTextWidth);

    ctx.restore();
  }, [
    uploadedImage,
    purpose,
    certifierName,
    thaiDate,
    includeCertifiedCopy,
    opacity,
    grayscale,
    inkColor,
    showDoubleLines,
  ]);

  // Re-render canvas and calculate real output file size via toBlob
  useEffect(() => {
    renderCanvas();

    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    const mimeType = exportFormat === "jpeg" ? "image/jpeg" : "image/png";
    const quality = exportFormat === "jpeg" ? jpgQuality / 100 : undefined;

    canvas.toBlob(
      (blob) => {
        if (!cancelled) {
          setEstimatedBytes(blob ? blob.size : null);
        }
      },
      mimeType,
      quality
    );

    return () => {
      cancelled = true;
    };
  }, [renderCanvas, exportFormat, jpgQuality]);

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
      showToast(
        "โหลดรูปภาพในเบราว์เซอร์เรียบร้อย (ไม่มีการอัปโหลดขึ้นเซิร์ฟเวอร์)",
        "success"
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้ กรุณาลองไฟล์อื่น", "warning");
    };
    img.src = objectUrl;
  };

  const handleResetToSample = () => {
    setUploadedImage(null);
    setFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    showToast("สลับกลับเป็นบัตรตัวอย่างสำหรับทดสอบแล้ว", "info");
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mimeType = exportFormat === "jpeg" ? "image/jpeg" : "image/png";
    const ext = exportFormat === "jpeg" ? "jpg" : "png";
    const quality = exportFormat === "jpeg" ? jpgQuality / 100 : undefined;

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          showToast("ไม่สามารถสร้างไฟล์ดาวน์โหลดได้ กรุณาลองใหม่อีกครั้ง", "warning");
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const safeStamp = new Date().toISOString().slice(0, 10);
        link.download = `krobprom-watermark-${safeStamp}.${ext}`;
        link.href = url;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(
          `ดาวน์โหลดไฟล์ ${ext.toUpperCase()} (${formatFileSize(blob.size)}) สำเร็จแล้ว!`,
          "success"
        );
      },
      mimeType,
      quality
    );
  };

  const isUnder1MB = estimatedBytes !== null && estimatedBytes <= 1024 * 1024;

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="พร้อมยื่น — ขีดคร่อมสำเนาบัตรประชาชน"
      description="ใส่เส้นขีดคร่อมและข้อความรับรองสำเนาถูกต้องให้ปลอดภัยก่อนส่งเอกสาร ทำงานด้วย HTML5 Canvas ในเครื่องของคุณ 100% ไม่อัปโหลดไฟล์ใดๆ ขึ้นเซิร์ฟเวอร์"
      disclaimer="ข้อแนะนำความปลอดภัย: ควรขีดคร่อมทับตัวบัตร (ไม่ทับใบหน้าจนดูไม่ออก) ระบุวัตถุประสงค์ วันที่ พ.ศ. และปิดบังหรือเบลอเลขหลังบัตร (Laser ID) หากหน่วยงานไม่ได้ร้องขอ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Canvas Preview */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-xs">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1E293B]">
                <ImageIcon className="h-4 w-4 text-[#0F766E]" />
                <span>
                  {uploadedImage
                    ? `ไฟล์ในเครื่อง: ${fileName}`
                    : "บัตรตัวอย่างสำหรับทดสอบ (Demo Card)"}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                <ShieldCheck className="h-3 w-3" />
                Zero Upload
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-100">
              <canvas
                ref={canvasRef}
                className="block h-auto w-full"
                aria-label="ตัวอย่างสำเนาบัตรที่ขีดคร่อมลายน้ำแล้ว"
              />
            </div>

            {/* Real-time estimated file size bar */}
            {estimatedBytes !== null && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs">
                <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
                  <FileImage className="h-3.5 w-3.5 text-[#0F766E]" />
                  ขนาดไฟล์ส่งออกโดยประมาณ ({exportFormat.toUpperCase()}):
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                    isUnder1MB
                      ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                      : "bg-[#FFFBEB] border border-[#FDE68A] text-[#B45309]"
                  }`}
                >
                  {formatFileSize(estimatedBytes)}
                  <span className="font-medium">
                    {isUnder1MB ? "• ผ่านเกณฑ์เว็บทั่วไป" : "• ไฟล์ใหญ่กว่า 1 MB"}
                  </span>
                </span>
              </div>
            )}

            {/* Action bar under canvas */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="hidden"
                id="watermark-file-upload"
              />
              <label
                htmlFor="watermark-file-upload"
                className="inline-flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-sm font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                เลือกรูปบัตรจากเครื่อง
              </label>

              {uploadedImage && (
                <button
                  type="button"
                  onClick={handleResetToSample}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  ใช้บัตรตัวอย่าง
                </button>
              )}

              <button
                type="button"
                onClick={handleDownload}
                className="ml-auto inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลด {exportFormat.toUpperCase()} ทันที
              </button>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ตั้งค่าข้อความ ลายน้ำ และไฟล์ส่งออก
              </h2>
            </div>

            {/* Presets */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">
                พรีเซ็ตวัตถุประสงค์ยอดนิยม
              </label>
              <div className="flex flex-wrap gap-2">
                {PURPOSE_PRESETS.map((preset) => {
                  const active = purpose === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPurpose(preset)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#0F766E] text-white"
                          : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E]"
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Purpose Input */}
            <div>
              <label
                htmlFor="wm-purpose"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                ข้อความขีดคร่อม (แก้ไขได้เอง)
              </label>
              <input
                id="wm-purpose"
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                maxLength={80}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                placeholder="เช่น ใช้สำหรับสมัครงานบริษัท ... เท่านั้น"
              />
            </div>

            {/* Certifier Name & Date */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wm-name"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  ชื่อผู้รับรองสำเนา
                </label>
                <input
                  id="wm-name"
                  type="text"
                  value={certifierName}
                  onChange={(e) => setCertifierName(e.target.value)}
                  maxLength={60}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                  placeholder="ชื่อ-นามสกุล"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="wm-date"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    วันที่ (พ.ศ.)
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setThaiDate(getTodayThaiDate());
                      showToast("อัปเดตเป็นวันที่ปัจจุบัน (พ.ศ.) แล้ว", "info");
                    }}
                    className="text-[11px] font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    ใช้วันที่วันนี้
                  </button>
                </div>
                <input
                  id="wm-date"
                  type="text"
                  value={thaiDate}
                  onChange={(e) => setThaiDate(e.target.value)}
                  maxLength={40}
                  placeholder="เช่น 1 มกราคม 2570"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                />
              </div>
            </div>

            {/* Opacity Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
                <label htmlFor="wm-opacity">ความเข้มลายน้ำ</label>
                <span className="text-[#0F766E]">{opacity}%</span>
              </div>
              <input
                id="wm-opacity"
                type="range"
                min={20}
                max={100}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            {/* Ink Color */}
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                สีหมึกข้อความขีดคร่อม
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(INK_COLORS) as InkColor[]).map((key) => {
                  const active = inkColor === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setInkColor(key)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                          : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: INK_COLORS[key].hex }}
                      />
                      {INK_COLORS[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Export Format & JPG Quality */}
            <div className="border-t border-[#E2E8F0] pt-4 space-y-3">
              <span className="block text-xs font-semibold text-slate-600">
                รูปแบบไฟล์ดาวน์โหลด
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setExportFormat("jpeg")}
                  className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                    exportFormat === "jpeg"
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-xs font-bold">JPG (แนะนำ)</span>
                  <span className="block text-[10px] opacity-80">
                    ไฟล์เล็กผ่านเว็บราชการ
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setExportFormat("png")}
                  className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                    exportFormat === "png"
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span className="block text-xs font-bold">PNG</span>
                  <span className="block text-[10px] opacity-80">
                    คมชัดสูงสุด (ไฟล์ใหญ่กว่า)
                  </span>
                </button>
              </div>

              {exportFormat === "jpeg" && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1">
                    <label htmlFor="wm-jpg-quality">คุณภาพไฟล์ JPG</label>
                    <span className="text-[#0F766E]">{jpgQuality}%</span>
                  </div>
                  <input
                    id="wm-jpg-quality"
                    type="range"
                    min={50}
                    max={95}
                    step={1}
                    value={jpgQuality}
                    onChange={(e) => setJpgQuality(Number(e.target.value))}
                    className="w-full cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Toggles */}
            <div className="space-y-2.5 border-t border-[#E2E8F0] pt-4">
              <label className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 cursor-pointer">
                <span className="text-sm font-medium text-[#1E293B]">
                  โหมดขาว-ดำ (เหมาะสำหรับเอกสารราชการ)
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={grayscale}
                  onClick={() => setGrayscale((v) => !v)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    grayscale ? "bg-[#0F766E]" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      grayscale ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>

              <label className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 cursor-pointer">
                <span className="text-sm font-medium text-[#1E293B]">
                  แสดงข้อความ &ldquo;สำเนาถูกต้อง&rdquo;
                </span>
                <input
                  type="checkbox"
                  checked={includeCertifiedCopy}
                  onChange={(e) => setIncludeCertifiedCopy(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0F766E]"
                />
              </label>

              <label className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 cursor-pointer">
                <span className="text-sm font-medium text-[#1E293B]">
                  ขีดเส้นคู่ขนานคร่อมสำเนา
                </span>
                <input
                  type="checkbox"
                  checked={showDoubleLines}
                  onChange={(e) => setShowDoubleLines(e.target.checked)}
                  className="h-4 w-4 rounded accent-[#0F766E]"
                />
              </label>
            </div>

            <div className="rounded-xl bg-[#F0FDFA] border border-[#99F6E4] p-3 text-xs text-[#0F766E] flex items-start gap-2">
              <Check className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                ไฟล์ที่ดาวน์โหลดสร้างจากเบราว์เซอร์ของคุณโดยตรง ไม่มีลายน้ำโฆษณาของเว็บ และรองรับเฉพาะรูป JPG/PNG/WebP ไม่เกิน 15 MB
              </span>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

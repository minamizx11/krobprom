"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AppWindow,
  Copy,
  Download,
  ImagePlus,
  Sparkles,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

type ShapeMode = "square" | "rounded" | "circle";
type BgMode = "transparent" | "white" | "teal" | "custom";

interface FaviconSpec {
  size: number;
  filename: string;
  label: string;
  usage: string;
}

const FAVICON_SPECS: FaviconSpec[] = [
  {
    size: 16,
    filename: "favicon-16x16.png",
    label: "16 × 16 px",
    usage: "แท็บเบราว์เซอร์ (มาตรฐาน)",
  },
  {
    size: 32,
    filename: "favicon-32x32.png",
    label: "32 × 32 px",
    usage: "แท็บเบราว์เซอร์ Retina / บุ๊กมาร์ก",
  },
  {
    size: 180,
    filename: "apple-touch-icon.png",
    label: "180 × 180 px",
    usage: "ไอคอนหน้าจอโฮม iOS / iPadOS",
  },
  {
    size: 192,
    filename: "icon-192.png",
    label: "192 × 192 px",
    usage: "PWA / Android Home Screen",
  },
  {
    size: 512,
    filename: "icon-512.png",
    label: "512 × 512 px",
    usage: "PWA Splash Screen / App Store",
  },
];

const HTML_SNIPPET = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.webmanifest" />`;

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  size: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
}

function renderIconToCanvas(
  canvas: HTMLCanvasElement,
  size: number,
  sourceImg: HTMLImageElement | null,
  shape: ShapeMode,
  bgColor: string | null,
  paddingPct: number
) {
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, size, size);
  ctx.save();

  // Clip shape
  if (shape === "rounded") {
    drawRoundedRectPath(ctx, size, size * 0.22);
    ctx.clip();
  } else if (shape === "circle") {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
  }

  // Background fill
  if (bgColor) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, size, size);
  }

  const pad = (size * paddingPct) / 100;
  const innerSize = Math.max(1, size - pad * 2);

  if (sourceImg) {
    // Cover-crop center square from source image
    const sw = sourceImg.naturalWidth;
    const sh = sourceImg.naturalHeight;
    const side = Math.min(sw, sh);
    const sx = (sw - side) / 2;
    const sy = (sh - side) / 2;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(sourceImg, sx, sy, side, side, pad, pad, innerSize, innerSize);
  } else {
    // Default KrobProm sample compass/badge graphic
    if (!bgColor) {
      ctx.fillStyle = "#0F766E";
      ctx.fillRect(0, 0, size, size);
    }
    const cx = size / 2;
    const cy = size / 2;
    const r = innerSize * 0.36;

    // Outer ring
    ctx.strokeStyle = bgColor === "#FFFFFF" ? "#0F766E" : "#FFFFFF";
    ctx.lineWidth = Math.max(1.5, size * 0.06);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Diamond compass needle
    ctx.fillStyle = "#F59E0B";
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.72);
    ctx.lineTo(cx + r * 0.28, cy);
    ctx.lineTo(cx, cy + r * 0.72);
    ctx.lineTo(cx - r * 0.28, cy);
    ctx.closePath();
    ctx.fill();

    // Center dot
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(1, r * 0.14), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function FaviconMakerClient() {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mainPreviewRef = useRef<HTMLCanvasElement | null>(null);
  const sizeCanvasRefs = useRef<Record<number, HTMLCanvasElement | null>>({});

  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourceName, setSourceName] = useState<string>("ตัวอย่างโลโก้ KrobProm");
  const [shape, setShape] = useState<ShapeMode>("rounded");
  const [bgMode, setBgMode] = useState<BgMode>("teal");
  const [customBg, setCustomBg] = useState<string>("#0F766E");
  const [paddingPct, setPaddingPct] = useState<number>(8);

  const resolvedBg =
    bgMode === "transparent"
      ? null
      : bgMode === "white"
      ? "#FFFFFF"
      : bgMode === "teal"
      ? "#0F766E"
      : customBg;

  // Render main preview and all 5 size thumbnails whenever settings/source change
  useEffect(() => {
    if (mainPreviewRef.current) {
      renderIconToCanvas(
        mainPreviewRef.current,
        256,
        sourceImg,
        shape,
        resolvedBg,
        paddingPct
      );
    }
    for (const spec of FAVICON_SPECS) {
      const c = sizeCanvasRefs.current[spec.size];
      if (c) {
        renderIconToCanvas(
          c,
          spec.size,
          sourceImg,
          shape,
          resolvedBg,
          paddingPct
        );
      }
    }
  }, [sourceImg, shape, resolvedBg, paddingPct]);

  // Cleanup canvas buffers on unmount
  useEffect(() => {
    const mainCanvas = mainPreviewRef.current;
    const mapSnapshot = sizeCanvasRefs.current;
    return () => {
      if (mainCanvas) {
        mainCanvas.width = 0;
        mainCanvas.height = 0;
      }
      for (const spec of FAVICON_SPECS) {
        const c = mapSnapshot[spec.size];
        if (c) {
          c.width = 0;
          c.height = 0;
        }
      }
    };
  }, []);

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
      setSourceImg(img);
      setSourceName(file.name);
      showToast("โหลดรูปโลโก้เรียบร้อยแล้ว", "success");
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      showToast("ไม่สามารถอ่านไฟล์รูปภาพนี้ได้", "warning");
    };
    img.src = objectUrl;
  };

  const handleUseDefault = () => {
    setSourceImg(null);
    setSourceName("ตัวอย่างโลโก้ KrobProm");
    setBgMode("teal");
    setShape("rounded");
    setPaddingPct(8);
    showToast("สลับกลับเป็นโลโก้ตัวอย่างแล้ว", "info");
  };

  const downloadSize = useCallback(
    (spec: FaviconSpec) => {
      const off = document.createElement("canvas");
      renderIconToCanvas(
        off,
        spec.size,
        sourceImg,
        shape,
        resolvedBg,
        paddingPct
      );
      off.toBlob((blob) => {
        off.width = 0;
        off.height = 0;
        if (!blob) {
          showToast("ไม่สามารถสร้างไฟล์ PNG ได้", "warning");
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = spec.filename;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`ดาวน์โหลด ${spec.filename} (${spec.label}) แล้ว`, "success");
      }, "image/png");
    },
    [sourceImg, shape, resolvedBg, paddingPct, showToast]
  );

  const handleDownloadAll = () => {
    FAVICON_SPECS.forEach((spec, idx) => {
      window.setTimeout(() => {
        downloadSize(spec);
      }, idx * 180);
    });
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(HTML_SNIPPET);
      showToast("คัดลอกโค้ด HTML <link> แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้ กรุณาคัดลอกด้วยตนเอง", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="สร้าง Favicon & App Icon ครบทุกขนาด"
      description="อัปโหลดโลโก้ครั้งเดียว ส่งออกไฟล์ PNG ครบ 5 ขนาด (16–512 px) พร้อมโค้ด HTML ใช้งานทันที"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Controls & Main Preview */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AppWindow className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  ตั้งค่าไอคอน
                </h2>
              </div>
              <button
                type="button"
                onClick={handleUseDefault}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:underline dark:text-teal-400"
              >
                <Sparkles className="h-3.5 w-3.5" />
                ใช้โลโก้ตัวอย่าง
              </button>
            </div>

            {/* Upload Button */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800"
            >
              <ImagePlus className="h-4 w-4" />
              อัปโหลดรูปโลโก้ (JPG / PNG / WebP)
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <p className="mb-4 truncate text-xs text-slate-500 dark:text-slate-400">
              รูปปัจจุบัน: <span className="font-medium text-slate-700 dark:text-slate-200">{sourceName}</span>
            </p>

            {/* Large Preview */}
            <div className="keep-light mb-5 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-[linear-gradient(45deg,#e2e8f0_25%,transparent_25%,transparent_75%,#e2e8f0_75%,#e2e8f0),linear-gradient(45deg,#e2e8f0_25%,#f8fafc_25%,#f8fafc_75%,#e2e8f0_75%,#e2e8f0)] bg-[length:16px_16px] bg-[position:0_0,8px_8px] p-6">
              <canvas
                ref={mainPreviewRef}
                className="h-36 w-36 shadow-md"
              />
              <span className="mt-2.5 text-[11px] font-medium text-slate-600">
                พรีวิวขนาด 256 × 256 px
              </span>
            </div>

            {/* Shape */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                รูปทรงขอบไอคอน
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "square", label: "สี่เหลี่ยม" },
                    { id: "rounded", label: "มุมมน" },
                    { id: "circle", label: "วงกลม" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setShape(opt.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      shape === opt.id
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Background */}
            <div className="mb-4">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                สีพื้นหลัง
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "transparent", label: "โปร่งใส (PNG)" },
                    { id: "white", label: "ขาว (#FFFFFF)" },
                    { id: "teal", label: "Deep Teal" },
                    { id: "custom", label: "กำหนดสีเอง" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setBgMode(opt.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      bgMode === opt.id
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {bgMode === "custom" && (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="color"
                    value={customBg}
                    onChange={(e) => setCustomBg(e.target.value)}
                    className="h-9 w-12 cursor-pointer rounded-lg border border-slate-300 bg-white p-0.5 dark:border-slate-700"
                  />
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-300">
                    {customBg.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Padding */}
            <div>
              <div className="mb-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">ระยะขอบใน (Padding)</span>
                <span className="font-mono font-semibold">{paddingPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                value={paddingPct}
                onChange={(e) => setPaddingPct(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>
          </div>
        </div>

        {/* Right: 5 Output Sizes + HTML Snippet */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                ชุดไฟล์ PNG พร้อมใช้งาน (5 ขนาดมาตรฐาน)
              </h2>
              <button
                type="button"
                onClick={handleDownloadAll}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-amber-700"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลดครบทั้ง 5 ไฟล์
              </button>
            </div>

            <div className="space-y-2.5">
              {FAVICON_SPECS.map((spec) => (
                <div
                  key={spec.size}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="keep-light flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1.5">
                      <canvas
                        ref={(el) => {
                          sizeCanvasRefs.current[spec.size] = el;
                        }}
                        style={{
                          width: Math.min(44, Math.max(16, spec.size)),
                          height: Math.min(44, Math.max(16, spec.size)),
                        }}
                      />
                    </div>
                    <div>
                      <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {spec.filename}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {spec.label} • {spec.usage}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadSize(spec)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/70 dark:text-teal-200"
                  >
                    <Download className="h-3.5 w-3.5" />
                    โหลด PNG
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* HTML <link> Snippet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                โค้ด HTML สำหรับวางในแท็ก &lt;head&gt;
              </h3>
              <button
                type="button"
                onClick={() => void handleCopySnippet()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกโค้ด
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-teal-200">
              <code>{HTML_SNIPPET}</code>
            </pre>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

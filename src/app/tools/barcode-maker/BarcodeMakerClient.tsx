"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, Barcode, Download } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { encodeCode128B } from "@/lib/laborLandBizCalc";

export function BarcodeMakerClient() {
  const { showToast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [value, setValue] = useState("KROBPROM-2027");
  const [moduleWidth, setModuleWidth] = useState(2);
  const [barHeight, setBarHeight] = useState(100);
  const [showText, setShowText] = useState(true);

  const bits = useMemo(() => encodeCode128B(value.trim()), [value]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!bits) {
      canvas.width = 0;
      canvas.height = 0;
      return;
    }

    const quietModules = 10;
    const padY = 18;
    const textSpace = showText ? 28 : 0;
    const totalW = (bits.length + quietModules * 2) * moduleWidth;
    const totalH = padY * 2 + barHeight + textSpace;

    canvas.width = totalW;
    canvas.height = totalH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Solid white background for physical barcode scanners
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, totalW, totalH);

    ctx.fillStyle = "#000000";
    const startX = quietModules * moduleWidth;
    for (let i = 0; i < bits.length; i++) {
      if (bits[i] === "1") {
        ctx.fillRect(startX + i * moduleWidth, padY, moduleWidth, barHeight);
      }
    }

    if (showText) {
      ctx.fillStyle = "#0F172A";
      ctx.font = `600 ${Math.max(13, moduleWidth * 7)}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(value.trim(), totalW / 2, padY + barHeight + 6);
    }
  }, [bits, moduleWidth, barHeight, showText, value]);

  useEffect(() => {
    const canvas = canvasRef.current;
    return () => {
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
    };
  }, []);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !bits) {
      showToast("กรุณากรอกรหัส ASCII ที่ถูกต้องก่อนดาวน์โหลด", "warning");
      return;
    }
    canvas.toBlob((blob) => {
      if (!blob) {
        showToast("ไม่สามารถสร้างไฟล์ PNG ได้", "warning");
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const safeName = value.trim().replace(/[^a-zA-Z0-9_-]+/g, "_") || "barcode";
      a.href = url;
      a.download = `barcode-${safeName}.png`;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("ดาวน์โหลดไฟล์บาร์โค้ด PNG แล้ว", "success");
    }, "image/png");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างบาร์โค้ด CODE128 ดาวน์โหลด PNG"
      description="วาดบาร์โค้ด CODE128 (Set B) ความคมชัดสูงพื้นหลังขาวสำหรับสแกนจริง ประมวลผลในเบราว์เซอร์ 100%"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Barcode className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ตั้งค่าบาร์โค้ด CODE128
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ข้อความ / รหัสสินค้า (รองรับภาษาอังกฤษ ตัวเลข และสัญลักษณ์)
              </label>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="เช่น SKU-001234"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">ความกว้างเส้น (Module Width)</span>
                <span className="font-mono font-semibold">{moduleWidth} px</span>
              </div>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={moduleWidth}
                onChange={(e) => setModuleWidth(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">ความสูงแท่งบาร์โค้ด</span>
                <span className="font-mono font-semibold">{barHeight} px</span>
              </div>
              <input
                type="range"
                min={50}
                max={180}
                step={10}
                value={barHeight}
                onChange={(e) => setBarHeight(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={showText}
                onChange={(e) => setShowText(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              แสดงตัวอักษรรหัสใต้แท่งบาร์โค้ด
            </label>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                พรีวิวบาร์โค้ด (พื้นหลังขาวพร้อมสแกน)
              </h3>
              <button
                type="button"
                onClick={handleDownload}
                disabled={!bits}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-40"
              >
                <Download className="h-4 w-4" />
                ดาวน์โหลด PNG
              </button>
            </div>

            {!bits ? (
              <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                CODE128 (Set B) รองรับเฉพาะอักขระ ASCII (A–Z, a–z, 0–9 และสัญลักษณ์มาตรฐาน) และต้องไม่เป็นค่าว่าง
              </div>
            ) : (
              <div className="keep-light flex min-h-[200px] items-center justify-center overflow-x-auto rounded-xl border border-slate-200 bg-white p-6">
                <canvas ref={canvasRef} className="max-w-full" />
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

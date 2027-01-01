"use client";

import React, { useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import { Stamp, Upload, Download, Loader2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const MAX_PDF_BYTES = 25 * 1024 * 1024;
const PRESET_TEXTS = [
  "สำเนาถูกต้อง — ใช้สำหรับสมัครงานเท่านั้น",
  "เอกสารลับ (CONFIDENTIAL)",
  "ฉบับร่าง (DRAFT)",
  "ห้ามทำซ้ำหรือเผยแพร่",
];

async function renderWatermarkPng(
  text: string,
  colorHex: string,
  fontSizePx: number
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const scale = 3;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas error");

  const fontSpec = `700 ${fontSizePx * scale}px "IBM Plex Sans Thai", "Inter", sans-serif`;
  ctx.font = fontSpec;
  const metrics = ctx.measureText(text);
  const pad = 24 * scale;
  const w = Math.max(60, Math.ceil(metrics.width + pad * 2));
  const h = Math.max(40, Math.ceil(fontSizePx * scale * 1.6 + pad));

  canvas.width = w;
  canvas.height = h;
  ctx.font = fontSpec;
  ctx.fillStyle = colorHex;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("PNG error"))),
      "image/png"
    );
  });
  const bytes = new Uint8Array(await blob.arrayBuffer());
  canvas.width = 0;
  canvas.height = 0;

  return { bytes, width: w / scale, height: h / scale };
}

export function PdfWatermarkClient() {
  const { showToast } = useToast();

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [text, setText] = useState<string>(PRESET_TEXTS[0]);
  const [fontSize, setFontSize] = useState<number>(36);
  const [opacity, setOpacity] = useState<number>(30);
  const [angle, setAngle] = useState<number>(35);
  const [color, setColor] = useState<string>("#0F766E");
  const [processing, setProcessing] = useState<boolean>(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      showToast("กรุณาเลือกไฟล์ .pdf เท่านั้น", "warning");
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      showToast("ขนาดไฟล์ PDF เกิน 25 MB", "warning");
      return;
    }
    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      setPdfFile(file);
      setPageCount(doc.getPageCount());
      showToast(`โหลด "${file.name}" (${doc.getPageCount()} หน้า) เรียบร้อย`, "success");
    } catch {
      showToast("ไม่สามารถอ่านไฟล์ PDF นี้ได้", "warning");
    }
  };

  const handleApplyWatermark = async () => {
    if (!pdfFile) return;
    const cleanText = text.trim();
    if (!cleanText) {
      showToast("กรุณากรอกข้อความลายน้ำก่อน", "warning");
      return;
    }

    setProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(await pdfFile.arrayBuffer());
      const { bytes, width: wmW, height: wmH } = await renderWatermarkPng(
        cleanText,
        color,
        fontSize
      );
      const wmImg = await pdfDoc.embedPng(bytes);
      const rad = (angle * Math.PI) / 180;

      for (const page of pdfDoc.getPages()) {
        const { width, height } = page.getSize();
        const maxAllowedW = width * 0.85;
        const scale = wmW > maxAllowedW ? maxAllowedW / wmW : 1;
        const drawW = wmW * scale;
        const drawH = wmH * scale;

        // Center rotated image around (width/2, height/2)
        const cx = width / 2;
        const cy = height / 2;
        const x =
          cx - (drawW / 2) * Math.cos(rad) + (drawH / 2) * Math.sin(rad);
        const y =
          cy - (drawW / 2) * Math.sin(rad) - (drawH / 2) * Math.cos(rad);

        page.drawImage(wmImg, {
          x,
          y,
          width: drawW,
          height: drawH,
          rotate: degrees(angle),
          opacity: Math.max(0.05, Math.min(1, opacity / 100)),
        });
      }

      const outBytes = await pdfDoc.save();
      const buf = outBytes.buffer.slice(
        outBytes.byteOffset,
        outBytes.byteOffset + outBytes.byteLength
      ) as ArrayBuffer;
      const blob = new Blob([buf], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const base = pdfFile.name.replace(/\.pdf$/i, "");
      link.download = `${base}-watermarked.pdf`;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("คาดลายน้ำ PDF ทุกหน้าและดาวน์โหลดสำเร็จ!", "success");
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างคาดลายน้ำ PDF", "warning");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="คาดลายน้ำ PDF ทั้งไฟล์ (รองรับภาษาไทย 100%)"
      description="ใส่ข้อความลายน้ำภาษาไทยหรืออังกฤษลงทุกหน้าของไฟล์ PDF ปรับขนาด สี ความโปร่งใส และมุมเอียงได้ ประมวลผลผ่าน Canvas + pdf-lib ในเครื่อง 100%"
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleUpload}
            id="pdf-wm-upload"
            className="hidden"
          />
          <label
            htmlFor="pdf-wm-upload"
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center hover:border-[#0F766E] cursor-pointer"
          >
            <Upload className="h-9 w-9 text-[#0F766E]" />
            <p className="mt-2.5 text-sm font-bold text-[#1E293B]">
              {pdfFile
                ? `${pdfFile.name} (${pageCount} หน้า)`
                : "คลิกเพื่อเลือกไฟล์ PDF ที่ต้องการคาดลายน้ำ"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              ขนาดไม่เกิน 25 MB • ไม่ส่งไฟล์ขึ้นเซิร์ฟเวอร์
            </p>
          </label>

          {/* Presets */}
          <div className="flex flex-wrap gap-1.5">
            {PRESET_TEXTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setText(p)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  text === p
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ข้อความลายน้ำ (รองรับภาษาไทย 100%)
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={80}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="pdf-wm-size">ขนาดตัวอักษร</label>
                <span className="text-[#0F766E]">{fontSize} px</span>
              </div>
              <input
                id="pdf-wm-size"
                type="range"
                min={18}
                max={72}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="pdf-wm-op">ความโปร่งใส (Opacity)</label>
                <span className="text-[#0F766E]">{opacity}%</span>
              </div>
              <input
                id="pdf-wm-op"
                type="range"
                min={10}
                max={80}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="pdf-wm-angle">มุมเอียง</label>
                <span className="text-[#0F766E]">{angle}°</span>
              </div>
              <input
                id="pdf-wm-angle"
                type="range"
                min={-60}
                max={60}
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div>
              <label
                htmlFor="pdf-wm-color"
                className="block text-xs font-semibold text-slate-600 mb-1"
              >
                สีลายน้ำ
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="pdf-wm-color"
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-9 w-12 rounded-lg border border-[#CBD5E1] cursor-pointer p-0.5!"
                />
                <span className="text-xs font-mono text-slate-500">{color}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!pdfFile || processing}
            onClick={handleApplyWatermark}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
          >
            {processing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                กำลังคาดลายน้ำทุกหน้า...
              </>
            ) : (
              <>
                <Stamp className="h-4 w-4" />
                <Download className="h-4 w-4" />
                คาดลายน้ำ &amp; ดาวน์โหลด PDF
              </>
            )}
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

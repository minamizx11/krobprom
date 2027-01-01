"use client";

import React, { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Hash, Upload, Download, Loader2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type PositionId =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";
type FormatId = "num" | "num-of-total" | "page-num" | "thai-num";

const MAX_PDF_BYTES = 25 * 1024 * 1024;

const POSITIONS: { id: PositionId; label: string }[] = [
  { id: "top-left", label: "บนซ้าย" },
  { id: "top-center", label: "บนกลาง" },
  { id: "top-right", label: "บนขวา" },
  { id: "bottom-left", label: "ล่างซ้าย" },
  { id: "bottom-center", label: "ล่างกลาง" },
  { id: "bottom-right", label: "ล่างขวา" },
];

async function renderTextToPngBytes(
  text: string,
  fontSizePt: number
): Promise<{ bytes: Uint8Array; widthPt: number; heightPt: number }> {
  const scale = 3; // 3x HiDPI crisp Thai rendering
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas error");

  const fontSpec = `600 ${fontSizePt * scale}px "IBM Plex Sans Thai", "Inter", sans-serif`;
  ctx.font = fontSpec;
  const metrics = ctx.measureText(text);
  const pad = 6 * scale;
  const w = Math.max(10, Math.ceil(metrics.width + pad * 2));
  const h = Math.max(10, Math.ceil(fontSizePt * scale * 1.5 + pad));

  canvas.width = w;
  canvas.height = h;
  ctx.font = fontSpec;
  ctx.fillStyle = "#1E293B";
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

  return { bytes, widthPt: w / scale, heightPt: h / scale };
}

export function PdfPageNumbersClient() {
  const { showToast } = useToast();

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [position, setPosition] = useState<PositionId>("bottom-center");
  const [format, setFormat] = useState<FormatId>("thai-num");
  const [skipCover, setSkipCover] = useState<boolean>(false);
  const [startNumber, setStartNumber] = useState<number>(1);
  const [fontSize, setFontSize] = useState<number>(11);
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

  const handleApplyAndDownload = async () => {
    if (!pdfFile) return;
    setProcessing(true);
    try {
      const pdfDoc = await PDFDocument.load(await pdfFile.arrayBuffer());
      const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const pages = pdfDoc.getPages();
      const total = pages.length;
      const margin = 28;

      for (let i = 0; i < total; i++) {
        if (skipCover && i === 0) continue;

        const displayNum = startNumber + (skipCover ? i - 1 : i);
        const totalDisplayed = skipCover ? total - 1 : total;

        let label = String(displayNum);
        if (format === "num-of-total") label = `${displayNum} / ${totalDisplayed}`;
        else if (format === "page-num") label = `Page ${displayNum}`;
        else if (format === "thai-num") label = `หน้า ${displayNum}`;

        const page = pages[i];
        const { width, height } = page.getSize();
        const isTop = position.startsWith("top");
        const isLeft = position.endsWith("left");
        const isRight = position.endsWith("right");

        if (format === "thai-num") {
          // Render Thai label to HiDPI PNG to avoid WinAnsi encoding error
          const { bytes, widthPt, heightPt } = await renderTextToPngBytes(
            label,
            fontSize
          );
          const pngImg = await pdfDoc.embedPng(bytes);
          const x = isLeft
            ? margin
            : isRight
              ? width - margin - widthPt
              : (width - widthPt) / 2;
          const y = isTop ? height - margin - heightPt : margin;
          page.drawImage(pngImg, { x, y, width: widthPt, height: heightPt });
        } else {
          const textW = helvetica.widthOfTextAtSize(label, fontSize);
          const x = isLeft
            ? margin
            : isRight
              ? width - margin - textW
              : (width - textW) / 2;
          const y = isTop ? height - margin - fontSize : margin;
          page.drawText(label, {
            x,
            y,
            size: fontSize,
            font: helvetica,
            color: rgb(0.15, 0.2, 0.28),
          });
        }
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
      link.download = `${base}-numbered.pdf`;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("ใส่เลขหน้า PDF และดาวน์โหลดสำเร็จแล้ว!", "success");
    } catch {
      showToast("ไม่สามารถใส่เลขหน้าให้ไฟล์ PDF นี้ได้", "warning");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="ใส่เลขหน้า PDF อัตโนมัติ"
      description="ใส่เลขหน้าลงไฟล์ PDF เลือกวางได้ 6 ตำแหน่ง รองรับทั้งตัวเลข ภาษาอังกฤษ และภาษาไทย ('หน้า 1') พร้อมตัวเลือกข้ามหน้าปกและกำหนดเลขเริ่มต้น"
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleUpload}
            id="pdf-num-upload"
            className="hidden"
          />
          <label
            htmlFor="pdf-num-upload"
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center hover:border-[#0F766E] cursor-pointer"
          >
            <Upload className="h-9 w-9 text-[#0F766E]" />
            <p className="mt-2.5 text-sm font-bold text-[#1E293B]">
              {pdfFile
                ? `${pdfFile.name} (${pageCount} หน้า)`
                : "คลิกเพื่อเลือกไฟล์ PDF ที่ต้องการใส่เลขหน้า"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              ขนาดไม่เกิน 25 MB • ประมวลผลในเบราว์เซอร์ 100%
            </p>
          </label>

          {/* 6 Positions */}
          <div>
            <span className="block text-xs font-semibold text-slate-600 mb-2">
              ตำแหน่งวางเลขหน้า (6 จุด)
            </span>
            <div className="grid grid-cols-3 gap-2">
              {POSITIONS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPosition(p.id)}
                  className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                    position === p.id
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Format */}
          <div>
            <span className="block text-xs font-semibold text-slate-600 mb-2">
              รูปแบบเลขหน้า
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { id: "thai-num", label: "หน้า 1" },
                  { id: "num", label: "1" },
                  { id: "num-of-total", label: "1 / 10" },
                  { id: "page-num", label: "Page 1" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFormat(f.id)}
                  className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                    format === f.id
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Start number, Font size, Skip cover */}
          <div className="grid gap-3 sm:grid-cols-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เลขเริ่มต้น
              </label>
              <input
                type="number"
                min={1}
                value={startNumber}
                onChange={(e) =>
                  setStartNumber(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ขนาดตัวอักษร ({fontSize} pt)
              </label>
              <input
                type="number"
                min={8}
                max={24}
                value={fontSize}
                onChange={(e) =>
                  setFontSize(Math.max(8, Math.min(24, Number(e.target.value) || 11)))
                }
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={skipCover}
                onChange={(e) => setSkipCover(e.target.checked)}
                className="h-4 w-4 accent-[#0F766E]"
              />
              <span>ข้ามหน้าปก (หน้า 1)</span>
            </label>
          </div>

          <button
            type="button"
            disabled={!pdfFile || processing}
            onClick={handleApplyAndDownload}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
          >
            {processing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                กำลังใส่เลขหน้า PDF...
              </>
            ) : (
              <>
                <Hash className="h-4 w-4" />
                <Download className="h-4 w-4" />
                ใส่เลขหน้า &amp; ดาวน์โหลด PDF
              </>
            )}
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

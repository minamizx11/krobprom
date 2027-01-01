"use client";

import React, { useCallback, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  PenTool,
  Upload,
  Download,
  RotateCcw,
  Loader2,
  SlidersHorizontal,
  Image as ImageIcon,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const MAX_PDF_BYTES = 25 * 1024 * 1024; // 25 MB
const MAX_PDF_PAGES = 30;
const MAX_SIG_PNG_BYTES = 5 * 1024 * 1024; // 5 MB

const PEN_COLORS = [
  { id: "black", label: "ดำ", hex: "#0F172A" },
  { id: "navy", label: "น้ำเงินกรมท่า", hex: "#1E3A8A" },
  { id: "teal", label: "Deep Teal", hex: "#0F766E" },
];

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PdfSignClient() {
  const { showToast } = useToast();

  // PDF state
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [selectedPage, setSelectedPage] = useState<number>(1);
  const [pagePreviewUrl, setPagePreviewUrl] = useState<string | null>(null);
  const [pageAspect, setPageAspect] = useState<number>(595 / 842);
  const [renderingPage, setRenderingPage] = useState<boolean>(false);

  // Signature Pad state
  const sigCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [penColor, setPenColor] = useState<string>("#0F172A");
  const [penWidth, setPenWidth] = useState<number>(3);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [sigAspect, setSigAspect] = useState<number>(2.5);

  // Placement controls (% of page)
  const [posX, setPosX] = useState<number>(58);
  const [posY, setPosY] = useState<number>(78);
  const [sigWidthPct, setSigWidthPct] = useState<number>(28);
  const [savingPdf, setSavingPdf] = useState<boolean>(false);

  // Render selected PDF page preview using pdfjs-dist (client-only dynamic import)
  const renderPagePreview = useCallback(
    async (file: File, pageNum: number) => {
      setRenderingPage(true);
      let destroyTask: (() => Promise<void>) | null = null;
      const offCanvas = document.createElement("canvas");

      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const buffer = await file.arrayBuffer();
        const loadingTask = pdfjs.getDocument({ data: buffer });
        destroyTask = async () => {
          await loadingTask.destroy();
        };

        const srcPdf = await loadingTask.promise;
        if (srcPdf.numPages > MAX_PDF_PAGES) {
          showToast(
            `ไฟล์นี้มี ${srcPdf.numPages} หน้า เกินขีดจำกัดสูงสุด ${MAX_PDF_PAGES} หน้า`,
            "warning"
          );
          setPdfFile(null);
          setTotalPages(0);
          setPagePreviewUrl(null);
          return;
        }

        setTotalPages(srcPdf.numPages);
        const safePage = Math.max(1, Math.min(pageNum, srcPdf.numPages));
        const page = await srcPdf.getPage(safePage);
        const viewport = page.getViewport({ scale: 1.4 });

        offCanvas.width = Math.round(viewport.width);
        offCanvas.height = Math.round(viewport.height);
        setPageAspect(viewport.width / viewport.height);

        const ctx = offCanvas.getContext("2d");
        if (!ctx) throw new Error("Canvas error");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, offCanvas.width, offCanvas.height);

        await page.render({
          canvas: offCanvas,
          canvasContext: ctx,
          viewport,
        }).promise;

        setPagePreviewUrl(offCanvas.toDataURL("image/jpeg", 0.85));
        page.cleanup();
      } catch {
        showToast(
          "ไม่สามารถเปิดพรีวิวไฟล์ PDF นี้ได้ (ไฟล์อาจติดรหัสผ่านหรือเสียหาย)",
          "warning"
        );
      } finally {
        offCanvas.width = 0;
        offCanvas.height = 0;
        if (destroyTask) {
          try {
            await destroyTask();
          } catch {
            // Ignore cleanup error
          }
        }
        setRenderingPage(false);
      }
    },
    [showToast]
  );

  // Handle PDF Upload
  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      showToast("กรุณาเลือกไฟล์นามสกุล .pdf เท่านั้น", "warning");
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      showToast("ขนาดไฟล์ PDF เกิน 25 MB กรุณาเลือกไฟล์ที่เล็กกว่านี้", "warning");
      return;
    }

    setSelectedPage(1);
    setPdfFile(file);
    showToast(`โหลดไฟล์ "${file.name}" เรียบร้อยแล้ว`, "success");
    void renderPagePreview(file, 1);
  };

  const handleChangePage = (nextPage: number) => {
    if (!pdfFile) return;
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setSelectedPage(clamped);
    void renderPagePreview(pdfFile, clamped);
  };

  // Signature Pad pointer drawing
  const getPadCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = sigCanvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = getPadCoords(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = sigCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !lastPointRef.current) return;

    const pt = getPadCoords(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penWidth * 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    const canvas = sigCanvasRef.current;
    if (canvas) {
      setSignatureDataUrl(canvas.toDataURL("image/png"));
      setSigAspect(canvas.width / canvas.height);
    }
  };

  const handleClearPad = () => {
    const canvas = sigCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setSignatureDataUrl(null);
    showToast("ล้างลายเซ็นเรียบร้อยแล้ว", "info");
  };

  // Upload transparent PNG signature
  const handleUploadSigPng = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (file.type !== "image/png") {
      showToast("รองรับเฉพาะไฟล์ลายเซ็น PNG พื้นใส (.png) เท่านั้น", "warning");
      return;
    }
    if (file.size > MAX_SIG_PNG_BYTES) {
      showToast("ขนาดไฟล์ลายเซ็นเกิน 5 MB", "warning");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const temp = document.createElement("canvas");
      temp.width = img.naturalWidth;
      temp.height = img.naturalHeight;
      const ctx = temp.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        setSignatureDataUrl(temp.toDataURL("image/png"));
        setSigAspect(img.naturalWidth / Math.max(1, img.naturalHeight));
        showToast("โหลดรูปลายเซ็น PNG เรียบร้อยแล้ว", "success");
      }
      temp.width = 0;
      temp.height = 0;
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      showToast("ไม่สามารถอ่านไฟล์ PNG นี้ได้", "warning");
    };
    img.src = objectUrl;
  };

  // Stamp signature into PDF using pdf-lib
  const handleExportSignedPdf = async () => {
    if (!pdfFile) {
      showToast("กรุณาอัปโหลดไฟล์ PDF ก่อน", "warning");
      return;
    }
    if (!signatureDataUrl) {
      showToast("กรุณาวาดลายเซ็นหรืออัปโหลดรูปลายเซ็น PNG ก่อน", "warning");
      return;
    }

    setSavingPdf(true);
    try {
      const pdfBytes = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const pages = pdfDoc.getPages();
      const targetIndex = Math.max(0, Math.min(selectedPage - 1, pages.length - 1));
      const page = pages[targetIndex];

      const { width: pageW, height: pageH } = page.getSize();
      const sigRes = await fetch(signatureDataUrl);
      const sigBytes = new Uint8Array(await sigRes.arrayBuffer());
      const embeddedSig = await pdfDoc.embedPng(sigBytes);

      const drawW = (sigWidthPct / 100) * pageW;
      const drawH = drawW / Math.max(0.2, sigAspect);

      // Convert top-left % (UI) to PDF bottom-left coordinate system
      const pdfX = Math.max(
        0,
        Math.min((posX / 100) * pageW, pageW - drawW)
      );
      const topOffsetY = (posY / 100) * pageH;
      const pdfY = Math.max(0, Math.min(pageH - topOffsetY - drawH, pageH - drawH));

      page.drawImage(embeddedSig, {
        x: pdfX,
        y: pdfY,
        width: drawW,
        height: drawH,
      });

      const signedBytes = await pdfDoc.save();
      const outBuffer = signedBytes.buffer.slice(
        signedBytes.byteOffset,
        signedBytes.byteOffset + signedBytes.byteLength
      ) as ArrayBuffer;
      const blob = new Blob([outBuffer], { type: "application/pdf" });
      const baseName = pdfFile.name.replace(/\.pdf$/i, "");
      downloadBlob(blob, `${baseName}-signed.pdf`);
      showToast("ประทับลายเซ็นและดาวน์โหลด PDF เรียบร้อยแล้ว!", "success");
    } catch {
      showToast(
        "ไม่สามารถบันทึกลายเซ็นลงไฟล์ PDF นี้ได้ (ไฟล์อาจถูกป้องกันการแก้ไข)",
        "warning"
      );
    } finally {
      setSavingPdf(false);
    }
  };

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="เซ็นชื่อลง PDF (Client-side 100%)"
      description="วาดลายเซ็นด้วยเมาส์/นิ้ว หรืออัปโหลดลายเซ็น PNG พื้นใส แล้วจัดวางทับหน้า PDF จริงพร้อมดาวน์โหลดทันทีโดยไม่อัปโหลดเอกสารขึ้นเซิร์ฟเวอร์"
      disclaimer="เป็นการประทับภาพลายเซ็นลงบนเอกสาร PDF (Electronic Image Signature) ไม่ใช่ลายมือชื่อดิจิทัลแบบใบรับรอง CA (Digital Certificate) โปรดตรวจสอบข้อกำหนดของหน่วยงานปลายทาง"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: PDF Preview with Signature Overlay */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#1E293B]">
                  1. เอกสาร PDF และตำแหน่งลายเซ็น
                </h2>
                <p className="text-xs text-slate-500">
                  {pdfFile
                    ? `${pdfFile.name} (${totalPages} หน้า)`
                    : "รองรับไฟล์ .pdf ขนาดไม่เกิน 25 MB (สูงสุด 30 หน้า)"}
                </p>
              </div>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handlePdfUpload}
                id="pdf-sign-upload"
                className="hidden"
              />
              <label
                htmlFor="pdf-sign-upload"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                {pdfFile ? "เปลี่ยนไฟล์ PDF" : "เลือกไฟล์ PDF"}
              </label>
            </div>

            {/* Page Preview Stage */}
            {!pdfFile ? (
              <label
                htmlFor="pdf-sign-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-12 text-center hover:border-[#0F766E] transition-colors cursor-pointer"
              >
                <PenTool className="h-10 w-10 text-[#0F766E]" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกไฟล์ PDF ที่ต้องการเซ็นชื่อ
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  ไฟล์ทั้งหมดประมวลผลในเบราว์เซอร์ของคุณ 100%
                </p>
              </label>
            ) : (
              <div className="space-y-3">
                {totalPages > 1 && (
                  <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs">
                    <span className="font-semibold text-slate-600">
                      เลือกหน้าที่ต้องการเซ็น:
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={selectedPage <= 1 || renderingPage}
                        onClick={() => handleChangePage(selectedPage - 1)}
                        className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-bold disabled:opacity-40 cursor-pointer"
                      >
                        ก่อนหน้า
                      </button>
                      <span className="font-bold text-[#0F766E]">
                        หน้า {selectedPage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        disabled={selectedPage >= totalPages || renderingPage}
                        onClick={() => handleChangePage(selectedPage + 1)}
                        className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-bold disabled:opacity-40 cursor-pointer"
                      >
                        ถัดไป
                      </button>
                    </div>
                  </div>
                )}

                <div className="relative overflow-hidden rounded-xl border border-[#CBD5E1] bg-slate-100 p-2 flex justify-center">
                  {renderingPage ? (
                    <div className="flex h-80 items-center justify-center gap-2 text-sm text-slate-500">
                      <Loader2 className="h-5 w-5 animate-spin text-[#0F766E]" />
                      กำลังแสดงพรีวิวหน้า {selectedPage}...
                    </div>
                  ) : pagePreviewUrl ? (
                    <div
                      className="keep-light relative w-full max-w-lg shadow-sm"
                      style={{ aspectRatio: `${pageAspect}` }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pagePreviewUrl}
                        alt={`พรีวิวหน้า ${selectedPage}`}
                        className="block h-full w-full select-none"
                      />
                      {signatureDataUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={signatureDataUrl}
                          alt="ตำแหน่งลายเซ็น"
                          style={{
                            left: `${Math.min(posX, 100 - sigWidthPct)}%`,
                            top: `${Math.min(posY, 92)}%`,
                            width: `${sigWidthPct}%`,
                          }}
                          className="pointer-events-none absolute border border-dashed border-[#0F766E] bg-[#0F766E]/5"
                        />
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Signature Pad + Position Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Signature Pad Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <PenTool className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  2. วาดลายเซ็น หรืออัปโหลด PNG
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClearPad}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#D97706] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ล้าง
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border-2 border-dashed border-[#CBD5E1] bg-white keep-light">
              <canvas
                ref={sigCanvasRef}
                width={500}
                height={200}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="block h-40 w-full touch-none cursor-crosshair"
                aria-label="พื้นที่วาดลายเซ็น"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {PEN_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setPenColor(c.hex)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      penColor === c.hex
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.label}
                  </button>
                ))}
              </div>

              <input
                type="file"
                accept="image/png"
                onChange={handleUploadSigPng}
                id="sig-png-upload"
                className="hidden"
              />
              <label
                htmlFor="sig-png-upload"
                className="inline-flex items-center gap-1 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-1 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                ใช้ไฟล์ PNG
              </label>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="pen-width">ความหนาเส้นปากกา</label>
                <span className="text-[#0F766E]">{penWidth} px</span>
              </div>
              <input
                id="pen-width"
                type="range"
                min={1}
                max={6}
                step={1}
                value={penWidth}
                onChange={(e) => setPenWidth(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>

          {/* Placement & Export Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                3. ปรับตำแหน่งและขนาดลายเซ็น
              </h2>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="sig-x">ตำแหน่งแนวนอน (X)</label>
                  <span className="text-[#0F766E]">{posX}%</span>
                </div>
                <input
                  id="sig-x"
                  type="range"
                  min={0}
                  max={85}
                  value={posX}
                  onChange={(e) => setPosX(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="sig-y">ตำแหน่งแนวตั้ง (Y)</label>
                  <span className="text-[#0F766E]">{posY}%</span>
                </div>
                <input
                  id="sig-y"
                  type="range"
                  min={0}
                  max={90}
                  value={posY}
                  onChange={(e) => setPosY(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                  <label htmlFor="sig-w">ขนาดความกว้างลายเซ็น</label>
                  <span className="text-[#0F766E]">{sigWidthPct}%</span>
                </div>
                <input
                  id="sig-w"
                  type="range"
                  min={10}
                  max={60}
                  value={sigWidthPct}
                  onChange={(e) => setSigWidthPct(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleExportSignedPdf}
              disabled={savingPdf || !pdfFile || !signatureDataUrl}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {savingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  กำลังประทับลายเซ็น...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  ประทับลายเซ็น &amp; ดาวน์โหลด PDF
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

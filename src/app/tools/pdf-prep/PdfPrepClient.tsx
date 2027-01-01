"use client";

import React, { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  FileDown,
  Images,
  Upload,
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type ActiveTab = "img-to-pdf" | "pdf-shrink";
type PageSizeMode = "a4" | "fit";
type ImgQualityId = "small" | "balanced" | "sharp";
type ShrinkLevelId = "online" | "balanced" | "sharp";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGES = 30;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024; // 15 MB
const MAX_PDF_BYTES = 25 * 1024 * 1024; // 25 MB
const MAX_PDF_PAGES = 30;

const IMG_QUALITY_PRESETS: Record<
  ImgQualityId,
  { label: string; sub: string; quality: number; maxDim: number }
> = {
  small: {
    label: "เล็กสุด (65%)",
    sub: "ประหยัดพื้นที่ ผ่านเว็บที่จำกัดขนาดไฟล์",
    quality: 0.65,
    maxDim: 1500,
  },
  balanced: {
    label: "สมดุล (80%)",
    sub: "คมชัดอ่านง่าย ขนาดไฟล์กำลังดี",
    quality: 0.8,
    maxDim: 1900,
  },
  sharp: {
    label: "คมชัด (92%)",
    sub: "รายละเอียดสูงสุด เหมาะสำหรับพิมพ์",
    quality: 0.92,
    maxDim: 2400,
  },
};

const SHRINK_PRESETS: Record<
  ShrinkLevelId,
  { label: string; sub: string; dpi: number; quality: number }
> = {
  online: {
    label: "ส่งเอกสารออนไลน์ (~110 DPI, 65%)",
    sub: "ขนาดไฟล์เล็กที่สุด เหมาะสำหรับเว็บที่จำกัดไม่เกิน 1–2 MB",
    dpi: 110,
    quality: 0.65,
  },
  balanced: {
    label: "สมดุล (~140 DPI, 75%)",
    sub: "อ่านตัวหนังสือชัดและลดขนาดไฟล์ได้ดี",
    dpi: 140,
    quality: 0.75,
  },
  sharp: {
    label: "อ่านชัด (~170 DPI, 85%)",
    sub: "คงความคมชัดของตัวอักษรขนาดเล็กได้ดี",
    dpi: 170,
    quality: 0.85,
  },
};

interface QueuedImage {
  id: string;
  file: File;
  previewUrl: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

async function fileToJpegBytes(
  file: File,
  quality: number,
  maxDim: number
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new window.Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("ไม่สามารถอ่านไฟล์รูปภาพได้"));
      el.src = objectUrl;
    });

    let targetW = img.naturalWidth;
    let targetH = img.naturalHeight;
    if (Math.max(targetW, targetH) > maxDim) {
      const scale = maxDim / Math.max(targetW, targetH);
      targetW = Math.round(targetW * scale);
      targetH = Math.round(targetH * scale);
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("ไม่สามารถสร้าง Canvas Context ได้");

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("แปลงภาพไม่สำเร็จ"))),
        "image/jpeg",
        quality
      );
    });
    const buffer = await blob.arrayBuffer();
    return { bytes: new Uint8Array(buffer), width: targetW, height: targetH };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PdfPrepClient() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<ActiveTab>("img-to-pdf");

  // --- Tab 1: Image to PDF state ---
  const [images, setImages] = useState<QueuedImage[]>([]);
  const [pageSizeMode, setPageSizeMode] = useState<PageSizeMode>("a4");
  const [imgQuality, setImgQuality] = useState<ImgQualityId>("balanced");
  const [buildingPdf, setBuildingPdf] = useState<boolean>(false);
  const [builtPdfBlob, setBuiltPdfBlob] = useState<Blob | null>(null);
  const imagesRef = useRef<QueuedImage[]>([]);

  // Keep ref synced for unmount cleanup
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  // --- Tab 2: PDF Shrink state ---
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [shrinkLevel, setShrinkLevel] = useState<ShrinkLevelId>("balanced");
  const [shrinking, setShrinking] = useState<boolean>(false);
  const [shrinkProgress, setShrinkProgress] = useState<{
    current: number;
    total: number;
  }>({ current: 0, total: 0 });
  const [shrunkResult, setShrunkResult] = useState<{
    blob: Blob;
    originalSize: number;
    newSize: number;
    pageCount: number;
  } | null>(null);

  // Tab 1 handlers
  const handleAddImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const remainingSlots = MAX_IMAGES - images.length;
    if (remainingSlots <= 0) {
      showToast(`เพิ่มรูปได้สูงสุด ${MAX_IMAGES} รูปต่อครั้ง`, "warning");
      return;
    }

    const accepted: QueuedImage[] = [];
    let skippedType = 0;
    let skippedSize = 0;
    let skippedOverflow = 0;

    for (const file of files) {
      if (accepted.length >= remainingSlots) {
        skippedOverflow++;
        continue;
      }
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        skippedType++;
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        skippedSize++;
        continue;
      }
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length > 0) {
      setImages((prev) => [...prev, ...accepted]);
      setBuiltPdfBlob(null);
      showToast(`เพิ่มรูปภาพ ${accepted.length} รูปเรียบร้อย`, "success");
    }
    if (skippedType > 0) {
      showToast(
        `ข้าม ${skippedType} ไฟล์ที่ไม่ใช่ JPG, PNG หรือ WebP`,
        "warning"
      );
    }
    if (skippedSize > 0) {
      showToast(`ข้าม ${skippedSize} ไฟล์ที่มีขนาดเกิน 15 MB`, "warning");
    }
    if (skippedOverflow > 0) {
      showToast(
        `ข้าม ${skippedOverflow} ไฟล์เนื่องจากเกินโควต้าสูงสุด ${MAX_IMAGES} รูป`,
        "warning"
      );
    }
  };

  const handleMoveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
    setBuiltPdfBlob(null);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found) URL.revokeObjectURL(found.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
    setBuiltPdfBlob(null);
  };

  const handleClearImages = () => {
    images.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setImages([]);
    setBuiltPdfBlob(null);
    showToast("ล้างรายการรูปภาพทั้งหมดแล้ว", "info");
  };

  const handleBuildPdf = async () => {
    if (images.length === 0) {
      showToast("กรุณาเลือกรูปภาพอย่างน้อย 1 รูปก่อนสร้าง PDF", "warning");
      return;
    }

    setBuildingPdf(true);
    setBuiltPdfBlob(null);
    try {
      const pdfDoc = await PDFDocument.create();
      const preset = IMG_QUALITY_PRESETS[imgQuality];
      const A4_W = 595.28;
      const A4_H = 841.89;
      const margin = 24;

      for (const item of images) {
        const { bytes, width, height } = await fileToJpegBytes(
          item.file,
          preset.quality,
          preset.maxDim
        );
        const embeddedImg = await pdfDoc.embedJpg(bytes);

        if (pageSizeMode === "a4") {
          const page = pdfDoc.addPage([A4_W, A4_H]);
          const maxW = A4_W - margin * 2;
          const maxH = A4_H - margin * 2;
          const scale = Math.min(maxW / width, maxH / height);
          const drawW = width * scale;
          const drawH = height * scale;
          page.drawImage(embeddedImg, {
            x: (A4_W - drawW) / 2,
            y: (A4_H - drawH) / 2,
            width: drawW,
            height: drawH,
          });
        } else {
          // Fit page to image aspect ratio (in PDF points ~72 DPI)
          const page = pdfDoc.addPage([width * 0.75, height * 0.75]);
          page.drawImage(embeddedImg, {
            x: 0,
            y: 0,
            width: width * 0.75,
            height: height * 0.75,
          });
        }
      }

      const pdfBytes = await pdfDoc.save();
      const arrayBuffer = pdfBytes.buffer.slice(
        pdfBytes.byteOffset,
        pdfBytes.byteOffset + pdfBytes.byteLength
      ) as ArrayBuffer;
      const blob = new Blob([arrayBuffer], { type: "application/pdf" });
      setBuiltPdfBlob(blob);
      showToast(
        `รวม ${images.length} หน้าเป็น PDF (${formatFileSize(blob.size)}) สำเร็จแล้ว!`,
        "success"
      );
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างสร้างไฟล์ PDF กรุณาลองใหม่อีกครั้ง", "warning");
    } finally {
      setBuildingPdf(false);
    }
  };

  // Tab 2 handlers
  const handleSelectPdfFile = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      showToast(
        "ขนาดไฟล์ PDF เกิน 25 MB กรุณาเลือกไฟล์ที่เล็กกว่านี้เพื่อป้องกันเบราว์เซอร์ค้าง",
        "warning"
      );
      return;
    }

    setPdfFile(file);
    setShrunkResult(null);
    setShrinkProgress({ current: 0, total: 0 });
    showToast(`โหลดไฟล์ "${file.name}" (${formatFileSize(file.size)}) แล้ว`, "info");
  };

  const handleShrinkPdf = async () => {
    if (!pdfFile) {
      showToast("กรุณาเลือกไฟล์ PDF ที่ต้องการย่อขนาดก่อน", "warning");
      return;
    }

    setShrinking(true);
    setShrunkResult(null);
    setShrinkProgress({ current: 0, total: 0 });

    let destroyTask: (() => Promise<void>) | null = null;

    try {
      // Dynamic import strictly on client side to avoid SSR issues
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const fileBuffer = await pdfFile.arrayBuffer();
      const loadingTask = pdfjs.getDocument({ data: fileBuffer });
      destroyTask = async () => {
        await loadingTask.destroy();
      };
      const srcPdf = await loadingTask.promise;

      const totalPages = srcPdf.numPages;
      if (totalPages > MAX_PDF_PAGES) {
        showToast(
          `ไฟล์นี้มี ${totalPages} หน้า เกินขีดจำกัดสูงสุด ${MAX_PDF_PAGES} หน้าต่อครั้งเพื่อป้องกันเบราว์เซอร์ค้าง`,
          "warning"
        );
        return;
      }

      const preset = SHRINK_PRESETS[shrinkLevel];
      const renderScale = preset.dpi / 72;
      const outPdf = await PDFDocument.create();

      setShrinkProgress({ current: 0, total: totalPages });

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        setShrinkProgress({ current: pageNum, total: totalPages });
        const page = await srcPdf.getPage(pageNum);
        const origViewport = page.getViewport({ scale: 1 });
        const renderViewport = page.getViewport({ scale: renderScale });

        const canvas = document.createElement("canvas");
        canvas.width = Math.round(renderViewport.width);
        canvas.height = Math.round(renderViewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("ไม่สามารถสร้าง Canvas Context ได้");

        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({
          canvas,
          canvasContext: ctx,
          viewport: renderViewport,
        }).promise;

        const jpegBlob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error("แปลงหน้า PDF ไม่สำเร็จ"))),
            "image/jpeg",
            preset.quality
          );
        });
        const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
        const embeddedImg = await outPdf.embedJpg(jpegBytes);

        const outPage = outPdf.addPage([origViewport.width, origViewport.height]);
        outPage.drawImage(embeddedImg, {
          x: 0,
          y: 0,
          width: origViewport.width,
          height: origViewport.height,
        });

        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
      }

      const outBytes = await outPdf.save();
      const outBuffer = outBytes.buffer.slice(
        outBytes.byteOffset,
        outBytes.byteOffset + outBytes.byteLength
      ) as ArrayBuffer;
      const outBlob = new Blob([outBuffer], { type: "application/pdf" });

      setShrunkResult({
        blob: outBlob,
        originalSize: pdfFile.size,
        newSize: outBlob.size,
        pageCount: totalPages,
      });

      showToast(
        `ย่อขนาดไฟล์ PDF ครบ ${totalPages} หน้าเรียบร้อยแล้ว!`,
        "success"
      );
    } catch {
      showToast(
        "ไม่สามารถประมวลผลไฟล์ PDF นี้ได้ (ไฟล์อาจติดรหัสผ่านหรือเสียหาย)",
        "warning"
      );
    } finally {
      if (destroyTask) {
        try {
          await destroyTask();
        } catch {
          // Ignore worker cleanup error so primary error is preserved
        }
      }
      setShrinking(false);
    }
  };

  const shrinkPercent = shrunkResult
    ? Math.round(
        ((shrunkResult.originalSize - shrunkResult.newSize) /
          Math.max(1, shrunkResult.originalSize)) *
          100
      )
    : 0;

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="รวมรูปเป็น PDF & ย่อขนาดไฟล์ PDF"
      description="รวมภาพเอกสารหลายใบเป็นไฟล์ PDF ฉบับเดียว หรือย่อขนาดไฟล์ PDF ที่มีขนาดใหญ่ให้ผ่านเกณฑ์อัปโหลดของเว็บราชการและเว็บสมัครงาน ประมวลผลในเบราว์เซอร์ 100%"
    >
      <div className="space-y-6">
        {/* Mode Switcher Tabs */}
        <div
          className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          role="tablist"
          aria-label="โหมดจัดการไฟล์ PDF"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "img-to-pdf"}
            onClick={() => setActiveTab("img-to-pdf")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
              activeTab === "img-to-pdf"
                ? "bg-[#0F766E] text-white shadow-xs"
                : "text-slate-600 hover:text-[#0F766E]"
            }`}
          >
            <Images className="h-4 w-4" />
            รวมรูปเป็น PDF
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "pdf-shrink"}
            onClick={() => setActiveTab("pdf-shrink")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
              activeTab === "pdf-shrink"
                ? "bg-[#0F766E] text-white shadow-xs"
                : "text-slate-600 hover:text-[#0F766E]"
            }`}
          >
            <FileDown className="h-4 w-4" />
            ย่อขนาดไฟล์ PDF
          </button>
        </div>

        {/* TAB 1: IMAGE TO PDF */}
        {activeTab === "img-to-pdf" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Upload & Page List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-[#1E293B]">
                      รายการรูปภาพ ({images.length} / {MAX_IMAGES} หน้า)
                    </h2>
                    <p className="text-xs text-slate-500">
                      รองรับ JPG, PNG, WebP (ไม่เกิน 15 MB/รูป) จัดลำดับหน้าขึ้น-ลงได้
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleAddImages}
                      id="pdf-img-upload"
                      className="hidden"
                    />
                    <label
                      htmlFor="pdf-img-upload"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
                    >
                      <Upload className="h-4 w-4" />
                      เพิ่มรูปภาพ
                    </label>
                    {images.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearImages}
                        className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        ล้างทั้งหมด
                      </button>
                    )}
                  </div>
                </div>

                {images.length === 0 ? (
                  <label
                    htmlFor="pdf-img-upload"
                    className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center hover:border-[#0F766E] transition-colors cursor-pointer"
                  >
                    <Images className="h-10 w-10 text-slate-400" />
                    <p className="mt-3 text-sm font-bold text-[#1E293B]">
                      คลิกเพื่อเลือกรูปภาพเอกสารจากเครื่อง
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      เลือกพร้อมกันได้หลายไฟล์ (สูงสุด {MAX_IMAGES} รูป) • ไม่อัปโหลดขึ้นเซิร์ฟเวอร์
                    </p>
                  </label>
                ) : (
                  <ul className="space-y-2.5 max-h-[28rem] overflow-y-auto pr-1">
                    {images.map((item, idx) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] border border-[#99F6E4] text-xs font-bold text-[#0F766E]">
                          {idx + 1}
                        </span>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.previewUrl}
                          alt={`หน้าที่ ${idx + 1}`}
                          className="h-12 w-12 shrink-0 rounded-lg border border-[#E2E8F0] object-cover bg-white"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-[#1E293B]">
                            {item.file.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {formatFileSize(item.file.size)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, -1)}
                            disabled={idx === 0}
                            aria-label="เลื่อนขึ้น"
                            className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-600 hover:text-[#0F766E] disabled:opacity-35 cursor-pointer"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImage(idx, 1)}
                            disabled={idx === images.length - 1}
                            aria-label="เลื่อนลง"
                            className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-600 hover:text-[#0F766E] disabled:opacity-35 cursor-pointer"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(item.id)}
                            aria-label="ลบรูปนี้"
                            className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-500 hover:text-[#D97706] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Right: Settings & Build PDF */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
                <h2 className="text-base font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-3">
                  ตั้งค่าหน้ากระดาษและคุณภาพ
                </h2>

                <div>
                  <span className="block text-xs font-semibold text-slate-600 mb-2">
                    ขนาดหน้ากระดาษ
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPageSizeMode("a4");
                        setBuiltPdfBlob(null);
                      }}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                        pageSizeMode === "a4"
                          ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                          : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      A4 แนวตั้ง (แนะนำ)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPageSizeMode("fit");
                        setBuiltPdfBlob(null);
                      }}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                        pageSizeMode === "fit"
                          ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                          : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      พอดีขนาดรูป
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-600 mb-2">
                    ระดับคุณภาพรูปภาพใน PDF
                  </span>
                  <div className="space-y-2">
                    {(Object.keys(IMG_QUALITY_PRESETS) as ImgQualityId[]).map(
                      (key) => {
                        const preset = IMG_QUALITY_PRESETS[key];
                        const active = imgQuality === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setImgQuality(key);
                              setBuiltPdfBlob(null);
                            }}
                            className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                              active
                                ? "border-[#0F766E] bg-[#F0FDFA]"
                                : "border-[#E2E8F0] bg-white hover:bg-slate-50"
                            }`}
                          >
                            <p
                              className={`text-xs font-bold ${
                                active ? "text-[#0F766E]" : "text-[#1E293B]"
                              }`}
                            >
                              {preset.label}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {preset.sub}
                            </p>
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBuildPdf}
                  disabled={buildingPdf || images.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {buildingPdf ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      กำลังสร้างไฟล์ PDF...
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4" />
                      สร้างไฟล์ PDF ({images.length} หน้า)
                    </>
                  )}
                </button>

                {builtPdfBlob && (
                  <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#115E59]">
                      <CheckCircle2 className="h-5 w-5 text-[#0F766E]" />
                      <span>สร้างไฟล์ PDF สำเร็จ!</span>
                    </div>
                    <p className="text-xs text-[#0F766E]">
                      ขนาดไฟล์ผลลัพธ์:{" "}
                      <strong>{formatFileSize(builtPdfBlob.size)}</strong> (
                      {images.length} หน้า)
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        downloadBlob(
                          builtPdfBlob,
                          `krobprom-merged-${new Date().toISOString().slice(0, 10)}.pdf`
                        );
                        showToast("ดาวน์โหลดไฟล์ PDF เรียบร้อยแล้ว", "success");
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      ดาวน์โหลดไฟล์ PDF
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PDF SHRINK */}
        {activeTab === "pdf-shrink" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              {/* Mandatory Amber Note */}
              <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
                <p className="text-xs leading-relaxed text-amber-950">
                  <strong>หมายเหตุสำคัญ:</strong>{" "}
                  การย่อไฟล์จะแปลงแต่ละหน้าเป็นภาพเพื่อลดขนาด ข้อความใน PDF
                  จะไม่สามารถคลุมดำคัดลอกได้ เหมาะสำหรับสำเนาเอกสารหรือไฟล์สแกน
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-[#1E293B]">
                  1. เลือกไฟล์ PDF ที่ต้องการย่อขนาด
                </h2>

                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleSelectPdfFile}
                  id="pdf-shrink-upload"
                  className="hidden"
                />
                <label
                  htmlFor="pdf-shrink-upload"
                  className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center hover:border-[#0F766E] transition-colors cursor-pointer"
                >
                  <FileDown className="h-9 w-9 text-[#0F766E]" />
                  <p className="mt-3 text-sm font-bold text-[#1E293B]">
                    {pdfFile
                      ? pdfFile.name
                      : "คลิกเพื่อเลือกไฟล์ PDF จากเครื่อง"}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {pdfFile
                      ? `ขนาดเดิม: ${formatFileSize(pdfFile.size)} (คลิกเพื่อเปลี่ยนไฟล์)`
                      : `รองรับเฉพาะ .pdf ขนาดไม่เกิน 25 MB และสูงสุด ${MAX_PDF_PAGES} หน้า`}
                  </p>
                </label>

                {/* Progress bar */}
                {shrinking && shrinkProgress.total > 0 && (
                  <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#115E59]">
                      <span className="inline-flex items-center gap-1.5">
                        <Loader2 className="h-4 w-4 animate-spin text-[#0F766E]" />
                        กำลังประมวลผลหน้า {shrinkProgress.current} /{" "}
                        {shrinkProgress.total}
                      </span>
                      <span>
                        {Math.round(
                          (shrinkProgress.current / shrinkProgress.total) * 100
                        )}
                        %
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full bg-[#0F766E] transition-all duration-200"
                        style={{
                          width: `${Math.round(
                            (shrinkProgress.current / shrinkProgress.total) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Before vs After Comparison Card */}
                {shrunkResult && (
                  <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#115E59]">
                        <CheckCircle2 className="h-5 w-5 text-[#0F766E]" />
                        ย่อขนาดสำเร็จ ({shrunkResult.pageCount} หน้า)
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                          shrinkPercent > 0
                            ? "bg-[#0F766E] text-white"
                            : "bg-[#D97706] text-white"
                        }`}
                      >
                        {shrinkPercent > 0
                          ? `ลดลง ${shrinkPercent}%`
                          : "ไฟล์เดิมเล็กมากอยู่แล้ว"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-3">
                        <p className="text-[11px] font-semibold text-slate-500">
                          ขนาดไฟล์เดิม
                        </p>
                        <p className="mt-1 text-lg font-bold text-slate-700">
                          {formatFileSize(shrunkResult.originalSize)}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-3">
                        <p className="text-[11px] font-semibold text-slate-500">
                          ขนาดไฟล์ใหม่
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#0F766E]">
                          {formatFileSize(shrunkResult.newSize)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const baseName =
                          pdfFile?.name.replace(/\.pdf$/i, "") ?? "document";
                        downloadBlob(
                          shrunkResult.blob,
                          `${baseName}-shrunk.pdf`
                        );
                        showToast("ดาวน์โหลดไฟล์ PDF ที่ย่อขนาดแล้ว", "success");
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      ดาวน์โหลดไฟล์ PDF ที่ย่อขนาดแล้ว
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Compression Level Controls */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-3">
                  2. เลือกระดับการย่อขนาด
                </h2>

                <div className="space-y-2.5">
                  {(Object.keys(SHRINK_PRESETS) as ShrinkLevelId[]).map(
                    (key) => {
                      const preset = SHRINK_PRESETS[key];
                      const active = shrinkLevel === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setShrinkLevel(key);
                            setShrunkResult(null);
                          }}
                          className={`w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                            active
                              ? "border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#99F6E4]"
                              : "border-[#E2E8F0] bg-white hover:bg-slate-50"
                          }`}
                        >
                          <p
                            className={`text-xs sm:text-sm font-bold ${
                              active ? "text-[#0F766E]" : "text-[#1E293B]"
                            }`}
                          >
                            {preset.label}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {preset.sub}
                          </p>
                        </button>
                      );
                    }
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleShrinkPdf}
                  disabled={shrinking || !pdfFile}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {shrinking ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      กำลังย่อขนาด PDF...
                    </>
                  ) : (
                    <>
                      <FileDown className="h-4 w-4" />
                      เริ่มย่อขนาด PDF ในเครื่อง
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

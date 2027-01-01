"use client";

import React, { useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import {
  RotateCw,
  Upload,
  ArrowLeft,
  ArrowRight,
  Trash2,
  Download,
  Loader2,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { reorderPages } from "@/lib/mediaUtils";

const MAX_PDF_BYTES = 25 * 1024 * 1024;
const MAX_PAGES = 30;

interface PdfPageThumb {
  id: string;
  originalIndex: number; // 0-based
  thumbUrl: string;
  extraRotation: number; // 0, 90, 180, 270
}

export function PdfRotateClient() {
  const { showToast } = useToast();

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PdfPageThumb[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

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

    setLoading(true);
    setPages([]);
    let destroyTask: (() => Promise<void>) | null = null;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const buffer = await file.arrayBuffer();
      const loadingTask = pdfjs.getDocument({ data: buffer });
      destroyTask = async () => {
        await loadingTask.destroy();
      };
      const srcPdf = await loadingTask.promise;

      if (srcPdf.numPages > MAX_PAGES) {
        showToast(
          `ไฟล์นี้มี ${srcPdf.numPages} หน้า (รองรับสูงสุด ${MAX_PAGES} หน้าเพื่อป้องกันเบราว์เซอร์ค้าง)`,
          "warning"
        );
        return;
      }

      const thumbs: PdfPageThumb[] = [];
      for (let i = 1; i <= srcPdf.numPages; i++) {
        const page = await srcPdf.getPage(i);
        const vp = page.getViewport({ scale: 0.45 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(vp.width));
        canvas.height = Math.max(1, Math.round(vp.height));
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas, canvasContext: ctx, viewport: vp }).promise;
          thumbs.push({
            id: `pg-${i}-${Date.now()}`,
            originalIndex: i - 1,
            thumbUrl: canvas.toDataURL("image/jpeg", 0.75),
            extraRotation: 0,
          });
        }
        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
      }

      setPdfFile(file);
      setPages(thumbs);
      showToast(`โหลด Thumbnail ครบ ${thumbs.length} หน้าเรียบร้อย`, "success");
    } catch {
      showToast("ไม่สามารถอ่านไฟล์ PDF นี้ได้", "warning");
    } finally {
      if (destroyTask) {
        try {
          await destroyTask();
        } catch {
          // Ignore worker cleanup error
        }
      }
      setLoading(false);
    }
  };

  const handleSavePdf = async () => {
    if (!pdfFile || pages.length === 0) return;
    setSaving(true);
    try {
      const srcDoc = await PDFDocument.load(await pdfFile.arrayBuffer());
      const outDoc = await PDFDocument.create();

      for (const item of pages) {
        const [copied] = await outDoc.copyPages(srcDoc, [item.originalIndex]);
        if (item.extraRotation !== 0) {
          const currentRot = copied.getRotation().angle;
          copied.setRotation(degrees((currentRot + item.extraRotation) % 360));
        }
        outDoc.addPage(copied);
      }

      const bytes = await outDoc.save();
      const buf = bytes.buffer.slice(
        bytes.byteOffset,
        bytes.byteOffset + bytes.byteLength
      ) as ArrayBuffer;
      const blob = new Blob([buf], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const base = pdfFile.name.replace(/\.pdf$/i, "");
      link.download = `${base}-edited.pdf`;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(`บันทึก PDF ใหม่ (${pages.length} หน้า) เรียบร้อยแล้ว!`, "success");
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างสร้างไฟล์ PDF ใหม่", "warning");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="หมุน ลบ & จัดเรียงหน้า PDF"
      description="ดูพรีวิว Thumbnail ทุกหน้าของเอกสาร PDF กดหมุนเฉพาะหน้าที่เอียง 90°, ลบหน้าที่ไม่ต้องการ หรือเลื่อนสลับลำดับ แล้วสร้างไฟล์ PDF ใหม่ทันทีในเครื่อง 100%"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#1E293B]">
              {pdfFile
                ? `${pdfFile.name} (คงเหลือ ${pages.length} หน้า)`
                : "เลือกไฟล์ PDF เพื่อจัดการหน้า"}
            </h2>
            <p className="text-xs text-slate-500">
              รองรับไฟล์ .pdf ไม่เกิน 25 MB (สูงสุด {MAX_PAGES} หน้า)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleUpload}
              id="pdf-rot-upload"
              className="hidden"
            />
            <label
              htmlFor="pdf-rot-upload"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              {pdfFile ? "เปลี่ยนไฟล์ PDF" : "เลือกไฟล์ PDF"}
            </label>

            {pages.length > 0 && (
              <button
                type="button"
                disabled={saving}
                onClick={handleSavePdf}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                บันทึก PDF ใหม่
              </button>
            )}
          </div>
        </div>

        {loading && (
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-10 text-center text-sm font-bold text-[#0F766E] flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            กำลังสร้างพรีวิว Thumbnail ทุกหน้า...
          </div>
        )}

        {!loading && pages.length === 0 && (
          <label
            htmlFor="pdf-rot-upload"
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-white p-14 text-center hover:border-[#0F766E] cursor-pointer"
          >
            <RotateCw className="h-10 w-10 text-slate-400" />
            <p className="mt-3 text-sm font-bold text-[#1E293B]">
              คลิกเพื่ออัปโหลดไฟล์ PDF เพื่อหมุน/ลบ/เรียงหน้า
            </p>
          </label>
        )}

        {pages.length > 0 && (
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {pages.map((pg, idx) => (
              <div
                key={pg.id}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-xs flex flex-col items-center gap-2.5"
              >
                <div className="flex w-full items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>หน้า {idx + 1}</span>
                  {pg.extraRotation > 0 && (
                    <span className="text-[#0F766E]">+{pg.extraRotation}°</span>
                  )}
                </div>

                <div className="keep-light flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-50 p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pg.thumbUrl}
                    alt={`หน้า ${idx + 1}`}
                    style={{ transform: `rotate(${pg.extraRotation}deg)` }}
                    className="max-h-full max-w-full object-contain transition-transform"
                  />
                </div>

                <div className="flex w-full items-center justify-between gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => setPages((p) => reorderPages(p, idx, idx - 1))}
                    aria-label="ย้ายไปซ้าย"
                    className="rounded-lg border border-[#E2E8F0] p-1.5 text-slate-600 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPages((prev) =>
                        prev.map((x) =>
                          x.id === pg.id
                            ? { ...x, extraRotation: (x.extraRotation + 90) % 360 }
                            : x
                        )
                      )
                    }
                    aria-label="หมุน 90 องศา"
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-[#F0FDFA] border border-[#99F6E4] py-1.5 text-[11px] font-bold text-[#0F766E] cursor-pointer"
                  >
                    <RotateCw className="h-3 w-3" />
                    90°
                  </button>
                  <button
                    type="button"
                    disabled={idx === pages.length - 1}
                    onClick={() => setPages((p) => reorderPages(p, idx, idx + 1))}
                    aria-label="ย้ายไปขวา"
                    className="rounded-lg border border-[#E2E8F0] p-1.5 text-slate-600 disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPages((prev) =>
                        prev.length > 1
                          ? prev.filter((x) => x.id !== pg.id)
                          : prev
                      )
                    }
                    aria-label="ลบหน้านี้"
                    className="rounded-lg border border-[#E2E8F0] p-1.5 text-slate-400 hover:text-[#D97706] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolShell>
  );
}

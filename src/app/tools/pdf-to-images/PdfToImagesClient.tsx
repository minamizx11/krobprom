"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileImage, Upload, Download, Loader2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { parsePdfPageRange } from "@/lib/pdfPageRange";

const MAX_PDF_BYTES = 25 * 1024 * 1024;
const MAX_PAGES = 30;

interface ExportedPageImg {
  pageNum: number;
  url: string;
  sizeBytes: number;
}

function formatSize(bytes: number): string {
  const kb = bytes / 1024;
  return kb < 1024 ? `${kb.toFixed(0)} KB` : `${(kb / 1024).toFixed(2)} MB`;
}

export function PdfToImagesClient() {
  const { showToast } = useToast();
  const imagesRef = useRef<ExportedPageImg[]>([]);

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [rangeText, setRangeText] = useState<string>("");
  const [format, setFormat] = useState<"image/png" | "image/jpeg">("image/jpeg");
  const [scale, setScale] = useState<1 | 1.5 | 2>(1.5);
  const [converting, setConverting] = useState<boolean>(false);
  const [results, setResults] = useState<ExportedPageImg[]>([]);

  useEffect(() => {
    imagesRef.current = results;
  }, [results]);

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((r) => URL.revokeObjectURL(r.url));
    };
  }, []);

  const clearResults = () => {
    results.forEach((r) => URL.revokeObjectURL(r.url));
    setResults([]);
  };

  const handleSelectPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

    clearResults();
    let destroyTask: (() => Promise<void>) | null = null;
    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const loadingTask = pdfjs.getDocument({ data: await file.arrayBuffer() });
      destroyTask = async () => {
        await loadingTask.destroy();
      };
      const doc = await loadingTask.promise;
      if (doc.numPages > MAX_PAGES) {
        showToast(`รองรับสูงสุด ${MAX_PAGES} หน้าต่อครั้ง`, "warning");
        return;
      }
      setPdfFile(file);
      setTotalPages(doc.numPages);
      setRangeText(`1-${doc.numPages}`);
      showToast(`โหลด "${file.name}" (${doc.numPages} หน้า) เรียบร้อย`, "success");
    } catch {
      showToast("ไม่สามารถอ่านไฟล์ PDF นี้ได้", "warning");
    } finally {
      if (destroyTask) {
        try {
          await destroyTask();
        } catch {
          // Ignore cleanup
        }
      }
    }
  };

  const handleConvert = async () => {
    if (!pdfFile || totalPages === 0) return;

    const targetPages = rangeText.trim()
      ? parsePdfPageRange(rangeText, totalPages)
      : {
          valid: true,
          pages: Array.from({ length: totalPages }, (_, i) => i + 1),
        };

    if (!targetPages.valid) {
      showToast(targetPages.error ?? "ช่วงหน้าไม่ถูกต้อง", "warning");
      return;
    }

    clearResults();
    setConverting(true);
    let destroyTask: (() => Promise<void>) | null = null;

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const loadingTask = pdfjs.getDocument({ data: await pdfFile.arrayBuffer() });
      destroyTask = async () => {
        await loadingTask.destroy();
      };
      const doc = await loadingTask.promise;

      const out: ExportedPageImg[] = [];
      for (const pageNum of targetPages.pages) {
        const page = await doc.getPage(pageNum);
        const vp = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(vp.width));
        canvas.height = Math.max(1, Math.round(vp.height));
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas, canvasContext: ctx, viewport: vp }).promise;

          const blob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob(
              (b) => (b ? resolve(b) : reject(new Error("toBlob failed"))),
              format,
              format === "image/png" ? undefined : 0.92
            );
          });
          out.push({
            pageNum,
            url: URL.createObjectURL(blob),
            sizeBytes: blob.size,
          });
        }
        page.cleanup();
        canvas.width = 0;
        canvas.height = 0;
      }

      setResults(out);
      showToast(`แปลงเป็นรูปภาพครบ ${out.length} หน้าเรียบร้อย!`, "success");
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างแปลง PDF เป็นรูปภาพ", "warning");
    } finally {
      if (destroyTask) {
        try {
          await destroyTask();
        } catch {
          // Ignore cleanup
        }
      }
      setConverting(false);
    }
  };

  const ext = format === "image/png" ? "png" : "jpg";

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="แปลง PDF เป็นรูปภาพ (PNG / JPG)"
      description="แปลงไฟล์ PDF ทุกหน้าหรือเฉพาะช่วงหน้าที่เลือก (เช่น 1-3, 5) เป็นไฟล์รูปภาพความคมชัดสูง 1x / 1.5x / 2x ประมวลผลในเบราว์เซอร์ 100%"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4 max-w-3xl">
          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={handleSelectPdf}
            id="pdf-to-img-upload"
            className="hidden"
          />
          <label
            htmlFor="pdf-to-img-upload"
            className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center hover:border-[#0F766E] cursor-pointer"
          >
            <Upload className="h-9 w-9 text-[#0F766E]" />
            <p className="mt-2.5 text-sm font-bold text-[#1E293B]">
              {pdfFile
                ? `${pdfFile.name} (${totalPages} หน้า)`
                : "คลิกเพื่อเลือกไฟล์ PDF ที่ต้องการแปลงเป็นรูป"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              ขนาดไม่เกิน 25 MB • สูงสุด {MAX_PAGES} หน้า
            </p>
          </label>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ช่วงหน้าที่ต้องการแปลง
              </label>
              <input
                type="text"
                value={rangeText}
                onChange={(e) => setRangeText(e.target.value)}
                placeholder="เช่น 1-3, 5"
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-mono font-bold"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-1">
                รูปแบบภาพ
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setFormat("image/jpeg")}
                  className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                    format === "image/jpeg"
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  JPG
                </button>
                <button
                  type="button"
                  onClick={() => setFormat("image/png")}
                  className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                    format === "image/png"
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  PNG
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-1">
                ความคมชัด
              </span>
              <div className="grid grid-cols-3 gap-1">
                {([1, 1.5, 2] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScale(sc)}
                    className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                      scale === sc
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    {sc}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!pdfFile || converting}
            onClick={handleConvert}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
          >
            {converting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                กำลังแปลง PDF เป็นรูปภาพ...
              </>
            ) : (
              <>
                <FileImage className="h-4 w-4" />
                แปลงเป็นรูปภาพ ({ext.toUpperCase()})
              </>
            )}
          </button>
        </div>

        {results.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {results.map((item) => (
              <div
                key={item.pageNum}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-xs space-y-3"
              >
                <div className="keep-light flex h-52 items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-slate-50 p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={`หน้า ${item.pageNum}`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1E293B]">
                    หน้า {item.pageNum}{" "}
                    <span className="font-normal text-slate-500">
                      ({formatSize(item.sizeBytes)})
                    </span>
                  </span>
                  <a
                    href={item.url}
                    download={`page-${item.pageNum}.${ext}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-2.5 py-1.5 text-xs font-bold text-white hover:bg-[#115E59]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    โหลด
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolShell>
  );
}

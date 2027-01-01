"use client";

import React, { useMemo, useState } from "react";
import { PDFDocument } from "pdf-lib";
import {
  Files,
  Scissors,
  Upload,
  ArrowUp,
  ArrowDown,
  Trash2,
  Download,
  Loader2,
  FileText,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { parsePdfPageRange } from "@/lib/pdfPageRange";

type TabMode = "merge" | "split";

const MAX_MERGE_FILES = 20;
const MAX_PDF_BYTES = 25 * 1024 * 1024; // 25 MB

interface MergePdfItem {
  id: string;
  file: File;
  pageCount: number;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PdfMergeSplitClient() {
  const { showToast } = useToast();
  const [tab, setTab] = useState<TabMode>("merge");

  // Merge state
  const [mergeList, setMergeList] = useState<MergePdfItem[]>([]);
  const [merging, setMerging] = useState<boolean>(false);

  // Split state
  const [splitFile, setSplitFile] = useState<File | null>(null);
  const [splitTotalPages, setSplitTotalPages] = useState<number>(0);
  const [rangeInput, setRangeInput] = useState<string>("1");
  const [splitting, setSplitting] = useState<boolean>(false);

  const parsedRange = useMemo(
    () =>
      splitTotalPages > 0
        ? parsePdfPageRange(rangeInput, splitTotalPages)
        : { valid: false, pages: [] as number[], error: undefined },
    [rangeInput, splitTotalPages]
  );

  // Merge handlers
  const handleAddMergeFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;

    const remaining = MAX_MERGE_FILES - mergeList.length;
    if (remaining <= 0) {
      showToast(`รวมได้สูงสุด ${MAX_MERGE_FILES} ไฟล์ต่อครั้ง`, "warning");
      return;
    }

    const added: MergePdfItem[] = [];
    for (const file of files.slice(0, remaining)) {
      if (
        file.type !== "application/pdf" &&
        !file.name.toLowerCase().endsWith(".pdf")
      ) {
        showToast(`ข้าม "${file.name}" เนื่องจากไม่ใช่ไฟล์ PDF`, "warning");
        continue;
      }
      if (file.size > MAX_PDF_BYTES) {
        showToast(`ข้าม "${file.name}" เนื่องจากขนาดเกิน 25 MB`, "warning");
        continue;
      }
      try {
        const doc = await PDFDocument.load(await file.arrayBuffer());
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          file,
          pageCount: doc.getPageCount(),
        });
      } catch {
        showToast(
          `ไม่สามารถอ่าน "${file.name}" ได้ (ไฟล์อาจติดรหัสผ่านหรือเสียหาย)`,
          "warning"
        );
      }
    }

    if (added.length > 0) {
      setMergeList((prev) => [...prev, ...added]);
      showToast(`เพิ่มไฟล์ PDF ${added.length} ไฟล์เรียบร้อย`, "success");
    }
  };

  const handleMoveMerge = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= mergeList.length) return;
    setMergeList((prev) => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const handleMergeDownload = async () => {
    if (mergeList.length < 2) {
      showToast("กรุณาเลือกไฟล์ PDF อย่างน้อย 2 ไฟล์เพื่อรวม", "warning");
      return;
    }
    setMerging(true);
    try {
      const mergedPdf = await PDFDocument.create();
      for (const item of mergeList) {
        const srcDoc = await PDFDocument.load(await item.file.arrayBuffer());
        const copied = await mergedPdf.copyPages(
          srcDoc,
          srcDoc.getPageIndices()
        );
        copied.forEach((p) => mergedPdf.addPage(p));
      }
      const bytes = await mergedPdf.save();
      const buf = bytes.buffer.slice(
        bytes.byteOffset,
        bytes.byteOffset + bytes.byteLength
      ) as ArrayBuffer;
      const blob = new Blob([buf], { type: "application/pdf" });
      downloadBlob(
        blob,
        `krobprom-merged-${new Date().toISOString().slice(0, 10)}.pdf`
      );
      showToast(
        `รวม ${mergeList.length} ไฟล์ (${mergedPdf.getPageCount()} หน้า, ${formatFileSize(blob.size)}) สำเร็จ!`,
        "success"
      );
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างรวมไฟล์ PDF", "warning");
    } finally {
      setMerging(false);
    }
  };

  // Split handlers
  const handleSelectSplitFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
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
      showToast("ขนาดไฟล์ PDF เกิน 25 MB", "warning");
      return;
    }

    try {
      const doc = await PDFDocument.load(await file.arrayBuffer());
      const count = doc.getPageCount();
      setSplitFile(file);
      setSplitTotalPages(count);
      setRangeInput(count > 1 ? `1-${Math.min(3, count)}` : "1");
      showToast(`โหลด "${file.name}" (${count} หน้า) เรียบร้อย`, "success");
    } catch {
      showToast(
        "ไม่สามารถอ่านไฟล์ PDF นี้ได้ (ไฟล์อาจติดรหัสผ่านหรือเสียหาย)",
        "warning"
      );
    }
  };

  const handleSplitDownload = async () => {
    if (!splitFile || !parsedRange.valid) {
      showToast(
        parsedRange.error ?? "กรุณาเลือกไฟล์และระบุช่วงหน้าที่ถูกต้อง",
        "warning"
      );
      return;
    }
    setSplitting(true);
    try {
      const srcDoc = await PDFDocument.load(await splitFile.arrayBuffer());
      const outDoc = await PDFDocument.create();
      const zeroBasedIndices = parsedRange.pages.map((p) => p - 1);
      const copied = await outDoc.copyPages(srcDoc, zeroBasedIndices);
      copied.forEach((p) => outDoc.addPage(p));

      const bytes = await outDoc.save();
      const buf = bytes.buffer.slice(
        bytes.byteOffset,
        bytes.byteOffset + bytes.byteLength
      ) as ArrayBuffer;
      const blob = new Blob([buf], { type: "application/pdf" });
      const baseName = splitFile.name.replace(/\.pdf$/i, "");
      downloadBlob(blob, `${baseName}-pages.pdf`);
      showToast(
        `แยก ${parsedRange.pages.length} หน้า (${formatFileSize(blob.size)}) สำเร็จแล้ว!`,
        "success"
      );
    } catch {
      showToast("เกิดข้อผิดพลาดระหว่างแยกหน้า PDF", "warning");
    } finally {
      setSplitting(false);
    }
  };

  const totalMergePages = mergeList.reduce((sum, i) => sum + i.pageCount, 0);

  return (
    <ToolShell
      categoryLabel="รูปภาพ & ไฟล์"
      title="รวม & แยกหน้า PDF"
      description="รวมไฟล์ PDF หลายฉบับเป็นไฟล์เดียวแบบคงความคมชัดต้นฉบับ หรือแยกดึงเฉพาะช่วงหน้าที่ต้องการ เช่น 1-3, 5, 7-8 ประมวลผลในเบราว์เซอร์ 100%"
    >
      <div className="space-y-6">
        {/* Tabs */}
        <div
          className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "merge"}
            onClick={() => setTab("merge")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
              tab === "merge"
                ? "bg-[#0F766E] text-white"
                : "text-slate-600 hover:text-[#0F766E]"
            }`}
          >
            <Files className="h-4 w-4" />
            รวมไฟล์ PDF
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "split"}
            onClick={() => setTab("split")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
              tab === "split"
                ? "bg-[#0F766E] text-white"
                : "text-slate-600 hover:text-[#0F766E]"
            }`}
          >
            <Scissors className="h-4 w-4" />
            แยกหน้า PDF
          </button>
        </div>

        {/* TAB 1: MERGE */}
        {tab === "merge" && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#1E293B]">
                  รายการไฟล์ PDF ที่จะรวม ({mergeList.length} / {MAX_MERGE_FILES}{" "}
                  ไฟล์ • รวม {totalMergePages} หน้า)
                </h2>
                <p className="text-xs text-slate-500">
                  ไฟล์ละไม่เกิน 25 MB • เลื่อนลำดับขึ้น-ลงได้ก่อนรวม
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  multiple
                  onChange={handleAddMergeFiles}
                  id="merge-pdf-upload"
                  className="hidden"
                />
                <label
                  htmlFor="merge-pdf-upload"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  เพิ่มไฟล์ PDF
                </label>
                {mergeList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setMergeList([])}
                    className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    ล้างทั้งหมด
                  </button>
                )}
              </div>
            </div>

            {mergeList.length === 0 ? (
              <label
                htmlFor="merge-pdf-upload"
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center hover:border-[#0F766E] cursor-pointer"
              >
                <Files className="h-10 w-10 text-slate-400" />
                <p className="mt-3 text-sm font-bold text-[#1E293B]">
                  คลิกเพื่อเลือกไฟล์ PDF ตั้งแต่ 2 ไฟล์ขึ้นไป
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  สูงสุด {MAX_MERGE_FILES} ไฟล์ • ไม่มีการอัปโหลดขึ้นเซิร์ฟเวอร์
                </p>
              </label>
            ) : (
              <>
                <ul className="space-y-2">
                  {mergeList.map((item, idx) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] border border-[#99F6E4] text-xs font-bold text-[#0F766E]">
                        {idx + 1}
                      </span>
                      <FileText className="h-5 w-5 shrink-0 text-[#0F766E]" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs sm:text-sm font-semibold text-[#1E293B]">
                          {item.file.name}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {item.pageCount} หน้า • {formatFileSize(item.file.size)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveMerge(idx, -1)}
                          disabled={idx === 0}
                          aria-label="เลื่อนขึ้น"
                          className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-600 disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveMerge(idx, 1)}
                          disabled={idx === mergeList.length - 1}
                          aria-label="เลื่อนลง"
                          className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-600 disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setMergeList((prev) =>
                              prev.filter((x) => x.id !== item.id)
                            )
                          }
                          aria-label="ลบไฟล์"
                          className="rounded-lg border border-[#E2E8F0] bg-white p-1.5 text-slate-500 hover:text-[#D97706] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={handleMergeDownload}
                  disabled={merging || mergeList.length < 2}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
                >
                  {merging ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      กำลังรวมไฟล์ PDF...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      รวมและดาวน์โหลด PDF ({totalMergePages} หน้า)
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        )}

        {/* TAB 2: SPLIT */}
        {tab === "split" && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5 max-w-2xl">
            <div>
              <h2 className="text-base font-bold text-[#1E293B]">
                เลือกไฟล์ PDF และช่วงหน้าที่ต้องการแยก
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                ระบุช่วงหน้าได้อิสระ เช่น 1-3, 5, 7-8 (ระบบจะตัดเลขซ้ำให้อัตโนมัติ)
              </p>
            </div>

            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleSelectSplitFile}
              id="split-pdf-upload"
              className="hidden"
            />
            <label
              htmlFor="split-pdf-upload"
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center hover:border-[#0F766E] cursor-pointer"
            >
              <Scissors className="h-9 w-9 text-[#0F766E]" />
              <p className="mt-2.5 text-sm font-bold text-[#1E293B]">
                {splitFile
                  ? `${splitFile.name} (${splitTotalPages} หน้า)`
                  : "คลิกเพื่อเลือกไฟล์ PDF (1 ไฟล์)"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                ขนาดไม่เกิน 25 MB • คลิกเพื่อเปลี่ยนไฟล์
              </p>
            </label>

            {splitFile && (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="split-range"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    ช่วงหน้าที่ต้องการดึงออก (เอกสารมีทั้งหมด {splitTotalPages} หน้า)
                  </label>
                  <input
                    id="split-range"
                    type="text"
                    value={rangeInput}
                    onChange={(e) => setRangeInput(e.target.value)}
                    placeholder="เช่น 1-3, 5, 7-8"
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                  />
                </div>

                {parsedRange.valid ? (
                  <p className="text-xs font-semibold text-[#0F766E]">
                    จะดึงทั้งหมด {parsedRange.pages.length} หน้า:{" "}
                    {parsedRange.pages.join(", ")}
                  </p>
                ) : parsedRange.error ? (
                  <p className="text-xs font-semibold text-[#B45309]">
                    {parsedRange.error}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={handleSplitDownload}
                  disabled={splitting || !parsedRange.valid}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
                >
                  {splitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      กำลังแยกหน้า PDF...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" />
                      แยกหน้าและดาวน์โหลด PDF
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolShell>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Copy, Download, ListFilter } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { dedupeAndSortList } from "@/lib/textStudyCalc";

export function ListDedupeClient() {
  const { showToast } = useToast();
  const [rawText, setRawText] = useState(
    "สมชาย\nวิภา\nสมชาย\nกานดา\n\nอนันต์\nวิภา"
  );
  const [trim, setTrim] = useState(true);
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sortOrder, setSortOrder] = useState<"none" | "asc" | "desc">("asc");

  const result = useMemo(
    () =>
      dedupeAndSortList(rawText, {
        trim,
        ignoreCase,
        removeEmpty,
        sortOrder,
      }),
    [rawText, trim, ignoreCase, removeEmpty, sortOrder]
  );

  const outputText = result.resultLines.join("\n");

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
      showToast(`คัดลอกรายการสุทธิ ${result.uniqueCount} บรรทัดแล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownloadTxt = () => {
    if (!outputText) return;
    const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "krobprom-deduped-list.txt";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("ดาวน์โหลดไฟล์ .txt เรียบร้อย", "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ตัดรายการซ้ำ & เรียงลำดับบรรทัด"
      description="วางรายชื่อหรือรายการยาวๆ เพื่อตัดบรรทัดซ้ำและเรียงลำดับ ก–ฮ / A–Z ทันทีในเบราว์เซอร์"
      clientSideNote
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700 dark:text-slate-300">
            <label className="flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={trim}
                onChange={(e) => setTrim(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              ตัดช่องว่างหัว-ท้าย
            </label>
            <label className="flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={ignoreCase}
                onChange={(e) => setIgnoreCase(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              ไม่สนตัวพิมพ์เล็ก-ใหญ่
            </label>
            <label className="flex cursor-pointer items-center gap-1.5">
              <input
                type="checkbox"
                checked={removeEmpty}
                onChange={(e) => setRemoveEmpty(e.target.checked)}
                className="h-4 w-4 accent-teal-700"
              />
              ลบบรรทัดว่าง
            </label>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <ListFilter className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as "none" | "asc" | "desc")
              }
              className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="none">คงลำดับเดิม</option>
              <option value="asc">เรียง ก–ฮ / A–Z</option>
              <option value="desc">เรียงย้อนกลับ ฮ–ก / Z–A</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>รายการต้นฉบับ (บรรทัดละ 1 รายการ)</span>
              <span className="text-slate-500">ทั้งหมด {result.originalCount} บรรทัด</span>
            </div>
            <textarea
              rows={11}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-4 shadow-sm dark:border-teal-800 dark:bg-teal-950/30">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-teal-900 dark:text-teal-200">
                ผลลัพธ์: เหลือ {result.uniqueCount} บรรทัด (ตัดออก {result.removedCount})
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  disabled={!outputText}
                  className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-40"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอก
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  disabled={!outputText}
                  className="inline-flex items-center gap-1 rounded-xl border border-teal-300 bg-white px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-50 disabled:opacity-40 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  .txt
                </button>
              </div>
            </div>
            <textarea
              rows={11}
              readOnly
              value={outputText}
              className="w-full rounded-xl border border-teal-200 bg-white p-3 font-mono text-xs text-slate-900 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-100"
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

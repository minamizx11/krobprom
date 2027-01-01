"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeftRight,
  Copy,
  Download,
  Upload,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { csvToJson, jsonToCsv } from "@/lib/textStudyCalc";

const SAMPLE_CSV = `id,name,city,price
1,"กาแฟลาเต้, เย็น",กรุงเทพฯ,75
2,ชาเขียวมัทฉะ,เชียงใหม่,85
3,โกโก้เข้มข้น,ภูเก็ต,65`;

const SAMPLE_JSON = `[
  { "id": "1", "name": "กาแฟลาเต้, เย็น", "city": "กรุงเทพฯ", "price": 75 },
  { "id": "2", "name": "ชาเขียวมัทฉะ", "city": "เชียงใหม่", "price": 85 }
]`;

export function CsvJsonConverterClient() {
  const { showToast } = useToast();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<"csv-to-json" | "json-to-csv">("csv-to-json");
  const [input, setInput] = useState(SAMPLE_CSV);

  const result = useMemo(
    () => (mode === "csv-to-json" ? csvToJson(input) : jsonToCsv(input)),
    [mode, input]
  );

  const handleSwitchMode = (next: "csv-to-json" | "json-to-csv") => {
    setMode(next);
    if (result.ok) {
      setInput(result.output);
    } else {
      setInput(next === "csv-to-json" ? SAMPLE_CSV : SAMPLE_JSON);
    }
  };

  const handleUploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast("ไฟล์ใหญ่เกิน 5 MB", "warning");
      return;
    }
    const text = await file.text();
    setInput(text);
    if (file.name.toLowerCase().endsWith(".json")) {
      setMode("json-to-csv");
    } else if (file.name.toLowerCase().endsWith(".csv")) {
      setMode("csv-to-json");
    }
    showToast(`โหลดไฟล์ ${file.name} แล้ว`, "success");
  };

  const handleCopy = async () => {
    if (!result.ok) return;
    try {
      await navigator.clipboard.writeText(result.output);
      showToast("คัดลอกผลลัพธ์เรียบร้อย", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownload = () => {
    if (!result.ok) return;
    const isJson = mode === "csv-to-json";
    const content = isJson ? result.output : "\uFEFF" + result.output;
    const blob = new Blob([content], {
      type: isJson
        ? "application/json;charset=utf-8"
        : "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isJson ? "converted.json" : "converted.csv";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`ดาวน์โหลดไฟล์ ${a.download} แล้ว`, "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แปลงไฟล์ CSV ↔ JSON"
      description="แปลงสลับ CSV และ JSON ตามมาตรฐาน RFC 4180 รองรับภาษาไทย เครื่องหมายคำพูด และคอมม่าภายในช่อง"
      clientSideNote
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleSwitchMode("csv-to-json")}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                mode === "csv-to-json"
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              CSV → JSON
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode("json-to-csv")}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                mode === "json-to-csv"
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              JSON → CSV
            </button>
          </div>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Upload className="h-3.5 w-3.5" />
            อัปโหลดไฟล์ .csv / .json
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.json,text/csv,application/json"
            onChange={(e) => void handleUploadFile(e)}
            className="hidden"
          />
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <ArrowLeftRight className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              ข้อมูลต้นฉบับ ({mode === "csv-to-json" ? "CSV" : "JSON"})
            </div>
            <textarea
              rows={12}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-4 shadow-sm dark:border-teal-800 dark:bg-teal-950/30">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-teal-900 dark:text-teal-200">
                ผลลัพธ์ ({mode === "csv-to-json" ? "JSON" : "CSV"})
                {result.ok ? ` — ${result.rowCount} แถว` : ""}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  disabled={!result.ok}
                  className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-40"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอก
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!result.ok}
                  className="inline-flex items-center gap-1 rounded-xl border border-teal-300 bg-white px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-50 disabled:opacity-40 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  ดาวน์โหลด
                </button>
              </div>
            </div>

            {!result.ok ? (
              <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{result.error}</span>
              </div>
            ) : (
              <textarea
                rows={12}
                readOnly
                value={result.output}
                className="w-full rounded-xl border border-teal-200 bg-white p-3 font-mono text-xs text-slate-900 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-100"
              />
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

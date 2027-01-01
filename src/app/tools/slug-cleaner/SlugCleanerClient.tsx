"use client";

import { useMemo, useState } from "react";
import { Copy, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { cleanSlugOrFilename, type CleanTextMode } from "@/lib/textStudyCalc";

const MODES: Array<{ id: CleanTextMode; label: string; desc: string }> = [
  {
    id: "filename",
    label: "ชื่อไฟล์ปลอดภัย (_)",
    desc: "ลบอักขระต้องห้าม <>:\"/\\|?* และแทนช่องว่างด้วย _",
  },
  {
    id: "url-slug",
    label: "URL Slug (-)",
    desc: "ตัวพิมพ์เล็ก คั่นด้วย - รองรับภาษาไทยและอังกฤษสำหรับ SEO",
  },
  {
    id: "clean-spaces",
    label: "จัดระเบียบช่องว่าง",
    desc: "ลบช่องว่างซ้ำซ้อนและบรรทัดว่างเกินจำเป็น",
  },
];

export function SlugCleanerClient() {
  const { showToast } = useToast();
  const [input, setInput] = useState("รายงาน สรุปยอดขาย/ไตรมาส 4: *Final* (2027)?");
  const [mode, setMode] = useState<CleanTextMode>("filename");

  const output = useMemo(() => cleanSlugOrFilename(input, mode), [input, mode]);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      showToast("คัดลอกผลลัพธ์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ทำความสะอาดชื่อไฟล์ & URL Slug"
      description="แปลงข้อความให้เป็นชื่อไฟล์ปลอดภัยบน Windows/Mac หรือสร้าง URL Slug ที่สะอาดตาพร้อมคัดลอกคลิกเดียว"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                mode === m.id
                  ? "border-teal-600 bg-teal-50/80 dark:border-teal-500 dark:bg-teal-950/60"
                  : "border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {m.label}
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {m.desc}
              </p>
            </button>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <label className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                ข้อความต้นฉบับ
              </label>
            </div>
            <textarea
              rows={5}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="พิมพ์หรือวางชื่อไฟล์ / หัวข้อบทความที่นี่..."
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="rounded-2xl border border-teal-200 bg-teal-50/50 p-5 shadow-sm dark:border-teal-800 dark:bg-teal-950/30">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-teal-900 dark:text-teal-200">
                ผลลัพธ์พร้อมใช้งาน
              </span>
              <button
                type="button"
                onClick={() => void handleCopy()}
                disabled={!output}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-40"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอก
              </button>
            </div>
            <div className="min-h-[124px] break-all rounded-xl border border-teal-200 bg-white p-3.5 font-mono text-sm font-semibold text-slate-900 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-200">
              {output || (
                <span className="font-sans font-normal text-slate-400">
                  ผลลัพธ์จะแสดงที่นี่ทันที...
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

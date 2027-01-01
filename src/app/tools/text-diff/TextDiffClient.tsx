"use client";

import { useMemo, useState } from "react";
import { GitCompare } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { computeLineDiff } from "@/lib/textStudyCalc";

export function TextDiffClient() {
  const [textA, setTextA] = useState(
    "ข้อ 1. ค่าเช่าห้องพักเดือนละ 5,000 บาท\nข้อ 2. ค่าไฟหน่วยละ 7 บาท\nข้อ 3. ชำระภายในวันที่ 5 ของทุกเดือน"
  );
  const [textB, setTextB] = useState(
    "ข้อ 1. ค่าเช่าห้องพักเดือนละ 5,000 บาท\nข้อ 2. ค่าไฟคิดตามอัตราการไฟฟ้าจริง\nข้อ 3. ชำระภายในวันที่ 5 ของทุกเดือน\nข้อ 4. ห้ามเลี้ยงสัตว์ในอาคาร"
  );

  const diff = useMemo(() => computeLineDiff(textA, textB), [textA, textB]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เปรียบเทียบข้อความ 2 ชุด (Text Diff)"
      description="วางข้อความเวอร์ชันเก่าและใหม่ เพื่อไฮไลต์บรรทัดที่เพิ่ม (สีเขียว) และลบ (สีแดง) ทันทีในเบราว์เซอร์"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <label className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              ข้อความเดิม (เวอร์ชัน A)
            </label>
            <textarea
              rows={7}
              value={textA}
              onChange={(e) => setTextA(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <label className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              ข้อความใหม่ (เวอร์ชัน B)
            </label>
            <textarea
              rows={7}
              value={textB}
              onChange={(e) => setTextB(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                ผลการเปรียบเทียบทีละบรรทัด
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                + เพิ่ม {diff.addedCount} บรรทัด
              </span>
              <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-red-800 dark:bg-red-950 dark:text-red-300">
                − ลบ {diff.removedCount} บรรทัด
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                คงเดิม {diff.sameCount} บรรทัด
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 font-mono text-xs dark:border-slate-800">
            {diff.lines.length === 0 ? (
              <div className="p-6 text-center font-sans text-slate-400">
                ยังไม่มีข้อความสำหรับเปรียบเทียบ
              </div>
            ) : (
              diff.lines.map((line, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 border-b border-slate-100 px-3 py-1.5 last:border-b-0 dark:border-slate-800/70 ${
                    line.type === "added"
                      ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200"
                      : line.type === "removed"
                      ? "bg-red-50 text-red-900 dark:bg-red-950/50 dark:text-red-200"
                      : "text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <span className="w-4 shrink-0 select-none font-bold">
                    {line.type === "added" ? "+" : line.type === "removed" ? "−" : " "}
                  </span>
                  <span className="whitespace-pre-wrap break-words">
                    {line.text || " "}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateLikertStats } from "@/lib/workUniCalc";

export function LikertStatsCalcClient() {
  const [inputMode, setInputMode] = useState<"frequency" | "raw">("frequency");
  const [counts, setCounts] = useState<Record<number, number>>({
    5: 42,
    4: 38,
    3: 15,
    2: 4,
    1: 1,
  });
  const [rawText, setRawText] = useState("5, 5, 4, 4, 5, 3, 4, 5, 4, 4");

  const values: number[] =
    inputMode === "frequency"
      ? [5, 4, 3, 2, 1].flatMap((score) =>
          Array.from({ length: Math.min(5000, Math.max(0, counts[score] ?? 0)) }, () => score)
        )
      : rawText
          .split(/[\s,;\n]+/)
          .map((s) => Number(s))
          .filter((n) => Number.isFinite(n));

  const stats = calculateLikertStats(values);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณค่าเฉลี่ย S.D. & แปลผลแบบสอบถาม (Likert 5 ระดับ)"
      description="กรอกจำนวนผู้ตอบแต่ละระดับ (1–5) หรือวางชุดคะแนนดิบ เพื่อหาค่า Mean, S.D. และแปลผลมาตรฐานงานวิจัยไทยทันที"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                กรอกข้อมูลแบบสอบถาม
              </h2>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setInputMode("frequency")}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  inputMode === "frequency"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                กรอกจำนวนคน (1–5)
              </button>
              <button
                type="button"
                onClick={() => setInputMode("raw")}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  inputMode === "raw"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                วางตัวเลขดิบ
              </button>
            </div>
          </div>

          {inputMode === "frequency" ? (
            <div className="space-y-2.5">
              {[
                { score: 5, label: "5 — มากที่สุด" },
                { score: 4, label: "4 — มาก" },
                { score: 3, label: "3 — ปานกลาง" },
                { score: 2, label: "2 — น้อย" },
                { score: 1, label: "1 — น้อยที่สุด" },
              ].map((row) => (
                <div
                  key={row.score}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    ระดับ {row.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={0}
                      max={5000}
                      value={counts[row.score] ?? 0}
                      onChange={(e) =>
                        setCounts({
                          ...counts,
                          [row.score]: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-right font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    <span className="text-xs text-slate-500">คน</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <label className="mb-1.5 block text-xs text-slate-600 dark:text-slate-400">
                วางคะแนนคั่นด้วยเว้นวรรค คอมม่า หรือขึ้นบรรทัดใหม่
              </label>
              <textarea
                rows={7}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          )}
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ผลการแปลความหมาย (N = {stats.count.toLocaleString("th-TH")})
            </div>
            <div className="mt-1 text-2xl font-bold text-teal-900 dark:text-teal-100">
              ระดับ: {stats.interpretation}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 border-t border-teal-200/70 pt-3 text-xs dark:border-teal-800/70">
              <div>
                <span className="text-slate-600 dark:text-slate-400">ค่าเฉลี่ย (Mean)</span>
                <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
                  {stats.mean.toFixed(2)}
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">S.D. (กลุ่มตัวอย่าง)</span>
                <div className="font-mono text-lg font-bold text-amber-700 dark:text-amber-400">
                  {stats.sdSample.toFixed(2)}
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">S.D. (ประชากร)</span>
                <div className="font-mono text-lg font-bold text-slate-800 dark:text-slate-200">
                  {stats.sdPop.toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <div className="mb-1.5 font-semibold text-slate-900 dark:text-slate-100">
              เกณฑ์แปลผลค่าเฉลี่ย Likert 5 ระดับ (Best, 1977)
            </div>
            <p>4.51–5.00 = มากที่สุด • 3.51–4.50 = มาก • 2.51–3.50 = ปานกลาง • 1.51–2.50 = น้อย • 1.00–1.50 = น้อยที่สุด</p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

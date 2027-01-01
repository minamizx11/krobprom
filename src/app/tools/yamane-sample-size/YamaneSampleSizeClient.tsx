"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateSampleSize } from "@/lib/workUniCalc";

export function YamaneSampleSizeClient() {
  const [mode, setMode] = useState<"yamane" | "cochran">("yamane");
  const [populationN, setPopulationN] = useState(1000);
  const [marginE, setMarginE] = useState(0.05);
  const [confidence, setConfidence] = useState<90 | 95 | 99>(95);
  const [responseRate, setResponseRate] = useState(100);

  const result = calculateSampleSize(
    mode,
    populationN,
    marginE,
    confidence,
    responseRate
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณขนาดกลุ่มตัวอย่างวิจัย (Taro Yamane & Cochran)"
      description="คำนวณจำนวนกลุ่มตัวอย่างสำหรับทำวิจัย/วิทยานิพนธ์ รองรับทั้งกรณีทราบและไม่ทราบจำนวนประชากร"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              เลือกสูตร & กำหนดค่าพารามิเตอร์
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("yamane")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  mode === "yamane"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                Taro Yamane (ทราบประชากร N)
              </button>
              <button
                type="button"
                onClick={() => setMode("cochran")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  mode === "cochran"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                Cochran (ไม่ทราบประชากร)
              </button>
            </div>

            {mode === "yamane" && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  จำนวนประชากรทั้งหมด (N)
                </label>
                <input
                  type="number"
                  min={1}
                  step={100}
                  value={populationN}
                  onChange={(e) =>
                    setPopulationN(Math.max(1, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            )}

            {mode === "cochran" && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ระดับความเชื่อมั่น (Confidence Level)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {([90, 95, 99] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setConfidence(c)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                        confidence === c
                          ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                          : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {c}%
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ความคลาดเคลื่อนที่ยอมรับได้ (e)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[0.05, 0.03, 0.01].map((errVal) => (
                  <button
                    key={errVal}
                    type="button"
                    onClick={() => setMarginE(errVal)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                      marginE === errVal
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {errVal} ({errVal * 100}%)
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">เผื่ออัตราการตอบกลับ (Response Rate)</span>
                <span className="font-mono font-bold">{responseRate}%</span>
              </div>
              <input
                type="range"
                min={50}
                max={100}
                step={5}
                value={responseRate}
                onChange={(e) => setResponseRate(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ขนาดกลุ่มตัวอย่างขั้นต่ำที่ต้องเก็บ
            </div>
            <div className="mt-1 font-mono text-4xl font-bold text-teal-900 dark:text-teal-100">
              {result.baseSampleSize.toLocaleString("th-TH")} คน / ชุด
            </div>
            <div className="mt-3 rounded-xl bg-white/80 p-3 font-mono text-xs text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
              {result.formulaLabel}
            </div>
          </div>

          {responseRate < 100 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                จำนวนชุดที่ควรแจกเผื่ออัตราตอบกลับ {responseRate}%
              </div>
              <div className="mt-1 font-mono text-3xl font-bold text-amber-700 dark:text-amber-400">
                {result.adjustedSampleSize.toLocaleString("th-TH")} ชุด
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

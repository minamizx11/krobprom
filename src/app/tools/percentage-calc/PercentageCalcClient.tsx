"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Divide } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculatePercentage, type PercentageMode } from "@/lib/textStudyCalc";

const MODES: Array<{
  id: PercentageMode;
  title: string;
  labelA: string;
  labelB: string;
  defaultA: number;
  defaultB: number;
  suffix: string;
}> = [
  {
    id: "percent-of",
    title: "X% ของ Y เท่ากับเท่าไร?",
    labelA: "เปอร์เซ็นต์ (X%)",
    labelB: "จำนวนเต็ม (Y)",
    defaultA: 15,
    defaultB: 2500,
    suffix: "",
  },
  {
    id: "what-percent",
    title: "X เป็นกี่เปอร์เซ็นต์ของ Y?",
    labelA: "จำนวนย่อย (X)",
    labelB: "จำนวนทั้งหมด (Y)",
    defaultA: 45,
    defaultB: 180,
    suffix: "%",
  },
  {
    id: "pct-change",
    title: "เปลี่ยนแปลงกี่ % (จาก A เป็น B)",
    labelA: "ค่าเดิม (A)",
    labelB: "ค่าใหม่ (B)",
    defaultA: 1200,
    defaultB: 1500,
    suffix: "%",
  },
  {
    id: "reverse-discount",
    title: "หาราคาเต็มก่อนลดราคา",
    labelA: "ราคาหลังลดแล้ว (บาท)",
    labelB: "ส่วนลดที่ได้รับ (%)",
    defaultA: 790,
    defaultB: 20,
    suffix: " บาท",
  },
];

export function PercentageCalcClient() {
  const [mode, setMode] = useState<PercentageMode>("percent-of");
  const [a, setA] = useState(15);
  const [b, setB] = useState(2500);

  const activeConfig = MODES.find((m) => m.id === mode) ?? MODES[0];
  const result = useMemo(() => calculatePercentage(mode, a, b), [mode, a, b]);

  const handleModeChange = (next: (typeof MODES)[number]) => {
    setMode(next.id);
    setA(next.defaultA);
    setB(next.defaultB);
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เครื่องคิดเลขเปอร์เซ็นต์ 4 โหมด"
      description="รวม 4 สูตรเปอร์เซ็นต์ที่ใช้บ่อยที่สุด ทั้งหาส่วนลด เปอร์เซ็นต์การเปลี่ยนแปลง และหาราคาเต็มก่อนลด"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModeChange(m)}
              className={`rounded-2xl border p-3.5 text-left text-xs font-bold transition ${
                mode === m.id
                  ? "border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2">
              <Divide className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {activeConfig.title}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {activeConfig.labelA}
                </label>
                <input
                  type="number"
                  step="any"
                  value={a}
                  onChange={(e) => setA(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {activeConfig.labelB}
                </label>
                <input
                  type="number"
                  step="any"
                  value={b}
                  onChange={(e) => setB(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {!result.ok ? (
              <div className="flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                {result.error}
              </div>
            ) : (
              <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
                <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  คำตอบ
                </div>
                <div className="mt-1 text-4xl font-bold text-teal-900 dark:text-teal-100">
                  {result.value.toLocaleString("th-TH", {
                    maximumFractionDigits: 4,
                  })}
                  {activeConfig.suffix}
                </div>
                <p className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  {result.formulaText}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

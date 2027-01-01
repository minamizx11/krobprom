"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, PieChart } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateBudget503020 } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

const PRESETS = [
  { label: "50 / 30 / 20 (มาตรฐาน)", needs: 50, wants: 30, savings: 20 },
  { label: "50 / 20 / 30 (เน้นออม)", needs: 50, wants: 20, savings: 30 },
  { label: "60 / 20 / 20 (ภาระสูง)", needs: 60, wants: 20, savings: 20 },
  { label: "40 / 20 / 40 (FIRE)", needs: 40, wants: 20, savings: 40 },
];

export function Budget503020Client() {
  const [netIncome, setNetIncome] = useState(35000);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);
  const [savingsPct, setSavingsPct] = useState(20);

  const result = useMemo(
    () => calculateBudget503020(netIncome, needsPct, wantsPct, savingsPct),
    [netIncome, needsPct, wantsPct, savingsPct]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="จัดงบเงินเดือน 50/30/20"
      description="แบ่งรายได้สุทธิรายเดือนออกเป็น 3 ก้อนอย่างสมดุล (จำเป็น / ความสุข / ออมและลงทุน) พร้อมปรับสัดส่วนเองได้"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <PieChart className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              รายได้สุทธิ & สัดส่วนงบ
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                รายได้สุทธิหลังหักภาษี/ประกันสังคม (บาท/เดือน)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={netIncome}
                onChange={(e) => setNetIncome(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <p className="mb-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                พรีเซ็ตสูตรยอดนิยม
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setNeedsPct(p.needs);
                      setWantsPct(p.wants);
                      setSavingsPct(p.savings);
                    }}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition ${
                      needsPct === p.needs &&
                      wantsPct === p.wants &&
                      savingsPct === p.savings
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-teal-700 dark:text-teal-400">
                  จำเป็น (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={needsPct}
                  onChange={(e) => setNeedsPct(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-amber-700 dark:text-amber-400">
                  ความสุข (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={wantsPct}
                  onChange={(e) => setWantsPct(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  ออม/ลงทุน (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={savingsPct}
                  onChange={(e) =>
                    setSavingsPct(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            {!result.isValidTotal && (
              <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                ผลรวมสัดส่วนปัจจุบันคือ {result.totalPct}% กรุณาปรับให้รวมเท่ากับ 100%
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {/* Proportion Bar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>สัดส่วนการจัดสรรงบรายเดือน</span>
              <span>รวม {result.totalPct}%</span>
            </div>
            <div className="flex h-4 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="bg-teal-700 transition-all"
                style={{ width: `${Math.min(100, needsPct)}%` }}
              />
              <div
                className="bg-amber-500 transition-all"
                style={{ width: `${Math.min(100, wantsPct)}%` }}
              />
              <div
                className="bg-emerald-600 transition-all"
                style={{ width: `${Math.min(100, savingsPct)}%` }}
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4 dark:border-teal-800 dark:bg-teal-950/40">
                <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  จำเป็น (Needs {needsPct}%)
                </div>
                <div className="mt-1 text-xl font-bold text-teal-900 dark:text-teal-100">
                  {fmtBaht(result.needsAmount)} ฿
                </div>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  ค่าเช่า/ผ่อนบ้าน อาหาร น้ำไฟ เดินทาง
                </p>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800/60 dark:bg-amber-950/30">
                <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  ความสุข (Wants {wantsPct}%)
                </div>
                <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                  {fmtBaht(result.wantsAmount)} ฿
                </div>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  ช้อปปิ้ง คาเฟ่ ท่องเที่ยว บันเทิง
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                  ออม/ลงทุน (Savings {savingsPct}%)
                </div>
                <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                  {fmtBaht(result.savingsAmount)} ฿
                </div>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                  เงินฉุกเฉิน กองทุน DCA ปิดหนี้
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

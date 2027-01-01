"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, RefreshCw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateRefinance } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function RefinanceClient() {
  const [principal, setPrincipal] = useState(3000000);
  const [remainingYears, setRemainingYears] = useState(20);
  const [oldRate, setOldRate] = useState(5.5);
  const [newRate, setNewRate] = useState(3.25);
  const [mortgageFeePct, setMortgageFeePct] = useState(1);
  const [appraisalFee, setAppraisalFee] = useState(3500);
  const [stampDuty, setStampDuty] = useState(1500);

  const totalFees = useMemo(
    () => Math.round((principal * mortgageFeePct) / 100) + appraisalFee + stampDuty,
    [principal, mortgageFeePct, appraisalFee, stampDuty]
  );

  const result = useMemo(
    () =>
      calculateRefinance(
        principal,
        remainingYears,
        oldRate,
        newRate,
        totalFees
      ),
    [principal, remainingYears, oldRate, newRate, totalFees]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณความคุ้มค่ารีไฟแนนซ์บ้าน"
      description="เทียบดอกเบี้ยเดิมกับดอกเบี้ยใหม่ หักค่าจดจำนอง ค่าประเมิน และค่าอากร เพื่อดูจุดคุ้มทุนในช่วง 3 ปีแรก"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลสินเชื่อ & ค่าใช้จ่ายรีไฟแนนซ์
            </h2>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ยอดหนี้บ้านคงเหลือ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={100000}
                value={principal}
                onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เหลืออีก (ปี)
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={remainingYears}
                  onChange={(e) =>
                    setRemainingYears(Math.max(1, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ดอกเบี้ยเดิม (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.1}
                  value={oldRate}
                  onChange={(e) => setOldRate(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ดอกเบี้ยใหม่ (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.1}
                  value={newRate}
                  onChange={(e) => setNewRate(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <p className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                ค่าใช้จ่ายรีไฟแนนซ์ (รวม {fmtBaht(totalFees)} บาท)
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    จดจำนอง (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={5}
                    step={0.5}
                    value={mortgageFeePct}
                    onChange={(e) =>
                      setMortgageFeePct(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    ค่าประเมิน (฿)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={appraisalFee}
                    onChange={(e) =>
                      setAppraisalFee(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    อากร/อื่นๆ (฿)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={stampDuty}
                    onChange={(e) =>
                      setStampDuty(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {/* Verdict Banner */}
          <div
            className={`rounded-2xl border p-5 ${
              result.isWorthwhile3Years
                ? "border-teal-200 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40"
                : "border-amber-300 bg-amber-50 dark:border-amber-700/60 dark:bg-amber-950/40"
            }`}
          >
            <div className="flex items-start gap-3">
              {result.isWorthwhile3Years ? (
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-700 dark:text-teal-400" />
              ) : (
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              )}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {result.isWorthwhile3Years
                    ? `คุ้มค่าที่จะรีไฟแนนซ์! คุ้มทุนภายใน ${result.breakEvenMonths} เดือน`
                    : "อาจยังไม่คุ้มค่าในช่วง 3 ปีแรก (ลองขอ Retention ธนาคารเดิม)"}
                </h3>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                  ประหยัดดอกเบี้ยช่วง 3 ปีแรก{" "}
                  <span className="font-semibold">
                    {fmtBaht(result.first3YearsInterestSaved)} บาท
                  </span>{" "}
                  หลังหักค่าใช้จ่าย {fmtBaht(totalFees)} บาท คงเหลือกำไรสุทธิ{" "}
                  <span className="font-bold">
                    {fmtBaht(result.netSavings3Years)} บาท
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                ค่างวดเดิม vs ค่างวดใหม่
              </div>
              <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.oldMonthlyPayment)} ฿ →{" "}
                <span className="text-teal-700 dark:text-teal-400">
                  {fmtBaht(result.newMonthlyPayment)} ฿
                </span>
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                ค่างวดลดลง {fmtBaht(result.monthlyDiff)} บาท/เดือน
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                จุดคุ้มทุนค่าธรรมเนียม
              </div>
              <div className="mt-1 text-lg font-bold text-amber-700 dark:text-amber-400">
                {result.breakEvenMonths
                  ? `${result.breakEvenMonths} เดือน`
                  : "ไม่ถึงจุดคุ้มทุน"}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                ประหยัดดอกเบี้ยตลอดสัญญา (สุทธิ):{" "}
                {fmtBaht(result.netSavingsTotal)} ฿
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

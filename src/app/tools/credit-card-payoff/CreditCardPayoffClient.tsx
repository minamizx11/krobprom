"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, CreditCard, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateCreditCardPayoff } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function fmtMonths(m: number): string {
  if (m <= 0) return "0 เดือน";
  const y = Math.floor(m / 12);
  const rem = m % 12;
  if (y === 0) return `${rem} เดือน`;
  if (rem === 0) return `${y} ปี`;
  return `${y} ปี ${rem} เดือน (${m} งวด)`;
}

export function CreditCardPayoffClient() {
  const [balance, setBalance] = useState(50000);
  const [annualRate, setAnnualRate] = useState(16);
  const [monthlyPayment, setMonthlyPayment] = useState(4000);

  const result = useMemo(
    () => calculateCreditCardPayoff(balance, annualRate, monthlyPayment),
    [balance, annualRate, monthlyPayment]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="วางแผนปิดหนี้บัตรเครดิต"
      description="เทียบแผนจ่ายขั้นต่ำ 8% กับแผนจ่ายเพิ่มรายเดือน เพื่อดูจำนวนเดือนและดอกเบี้ยที่ประหยัดได้จริง"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลยอดหนี้บัตรเครดิต
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ยอดหนี้คงค้างทั้งหมด (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={balance}
                onChange={(e) => setBalance(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                อัตราดอกเบี้ยต่อปี (% — บัตรเครดิตไทยมาตรฐาน 16%)
              </label>
              <input
                type="number"
                min={0}
                max={40}
                step={0.5}
                value={annualRate}
                onChange={(e) => setAnnualRate(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[16, 18, 25].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setAnnualRate(r)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                      annualRate === r
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {r}% {r === 16 ? "(บัตรเครดิต)" : r === 25 ? "(บัตรกดเงินสด)" : ""}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ยอดที่คุณตั้งใจจ่ายต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlyPayment}
                onChange={(e) =>
                  setMonthlyPayment(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                ดอกเบี้ยเดือนแรกประมาณ{" "}
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {fmtBaht(result.firstMonthInterest)} บาท
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4 lg:col-span-7">
          {!result.canPayOff ? (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-700/60 dark:bg-amber-950/40">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-amber-900 dark:text-amber-200">
                    ยอดจ่ายต่อเดือนต่ำกว่าหรือเท่ากับดอกเบี้ย!
                  </h3>
                  <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
                    ดอกเบี้ยเดือนแรกอยู่ที่ {fmtBaht(result.firstMonthInterest)} บาท
                    หากจ่ายเพียง {fmtBaht(monthlyPayment)} บาท/เดือน หนี้จะไม่มีวันลดลง
                    กรุณาเพิ่มยอดจ่ายให้มากกว่า{" "}
                    <span className="font-bold">
                      {fmtBaht(Math.ceil(result.firstMonthInterest + 100))} บาท/เดือน
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
                <div className="flex items-center gap-2 text-teal-800 dark:text-teal-300">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    แผนจ่ายเดือนละ {fmtBaht(monthlyPayment)} บาท
                  </span>
                </div>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      ระยะเวลาปิดหนี้
                    </div>
                    <div className="mt-0.5 text-xl font-bold text-teal-800 dark:text-teal-200">
                      {fmtMonths(result.months)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      ดอกเบี้ยรวมทั้งหมด
                    </div>
                    <div className="mt-0.5 text-xl font-bold text-amber-700 dark:text-amber-400">
                      {fmtBaht(result.totalInterest)} ฿
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      ยอดจ่ายสุทธิรวม
                    </div>
                    <div className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                      {fmtBaht(result.totalPaid)} ฿
                    </div>
                  </div>
                </div>
              </div>

              {/* Comparison vs Minimum Payment (8%, floor 500) */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    เปรียบเทียบกับการจ่ายขั้นต่ำ (8% หรือขั้นต่ำ 500 บาท)
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      หากจ่ายขั้นต่ำไปเรื่อยๆ
                    </div>
                    <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                      {fmtMonths(result.minPaymentPlan.months)}
                    </div>
                    <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      ดอกเบี้ยรวม:{" "}
                      <span className="font-semibold text-amber-700 dark:text-amber-400">
                        {fmtBaht(result.minPaymentPlan.totalInterest)} บาท
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 dark:border-teal-800 dark:bg-teal-950/30">
                    <div className="text-xs font-medium text-teal-700 dark:text-teal-300">
                      แผนของคุณประหยัดกว่าจ่ายขั้นต่ำ
                    </div>
                    <div className="mt-1 text-lg font-bold text-teal-800 dark:text-teal-200">
                      ประหยัด {fmtBaht(result.interestSavedVsMin)} บาท
                    </div>
                    <div className="mt-1 text-xs text-teal-700 dark:text-teal-300">
                      ปลดหนี้เร็วขึ้น{" "}
                      <span className="font-semibold">
                        {result.monthsSavedVsMin} เดือน
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

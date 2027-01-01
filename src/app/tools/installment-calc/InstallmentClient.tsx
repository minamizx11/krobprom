"use client";

import { useMemo, useState } from "react";
import { CalendarClock } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateInstallment } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const MONTH_OPTIONS = [3, 6, 10, 12, 18, 24];

export function InstallmentClient() {
  const [price, setPrice] = useState(32900);
  const [months, setMonths] = useState(10);
  const [monthlyFlatRate, setMonthlyFlatRate] = useState(0.74);

  const result = useMemo(
    () => calculateInstallment(price, months, monthlyFlatRate),
    [price, months, monthlyFlatRate]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="เทียบผ่อน 0% vs ผ่อนมีดอกเบี้ย"
      description="เปรียบเทียบค่างวดและยอดจ่ายรวมระหว่างผ่อน 0% กับผ่อนแบบมีดอกเบี้ยรายเดือน (Flat Rate)"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลสินค้าที่ต้องการผ่อน
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ราคาสินค้า (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={price}
                onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                จำนวนงวดผ่อน (เดือน)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {MONTH_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      months === m
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {m} เดือน
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                อัตราดอกเบี้ยรายเดือน (Flat Rate %/เดือน)
              </label>
              <input
                type="number"
                min={0}
                max={10}
                step={0.01}
                value={monthlyFlatRate}
                onChange={(e) =>
                  setMonthlyFlatRate(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[0.65, 0.74, 0.89, 1.0].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMonthlyFlatRate(r)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      monthlyFlatRate === r
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {r}%/เดือน
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                แผนผ่อน 0% ({months} งวด)
              </div>
              <div className="mt-2 text-2xl font-bold text-teal-900 dark:text-teal-100">
                {fmtBaht(result.zeroPercentMonthly)} ฿
                <span className="text-xs font-normal"> /เดือน</span>
              </div>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                ยอดจ่ายรวม: {fmtBaht(price)} บาท (ดอกเบี้ย 0 บาท)
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                แผนผ่อนดอกเบี้ย {monthlyFlatRate}%/เดือน ({months} งวด)
              </div>
              <div className="mt-2 text-2xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.flatRateMonthly)} ฿
                <span className="text-xs font-normal"> /เดือน</span>
              </div>
              <div className="mt-2 text-xs text-amber-900/80 dark:text-amber-200/80">
                ยอดจ่ายรวม: {fmtBaht(result.totalPayment)} บาท
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              ส่วนต่างดอกเบี้ยที่ต้องจ่ายเพิ่มเมื่อเทียบกับผ่อน 0%
            </div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
              +{fmtBaht(result.extraCostVsZero)} บาท
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
              คิดเป็นดอกเบี้ยแบบคงที่ประมาณ {result.approxAnnualFlatPct.toFixed(2)}% ต่อปี
              (หากร้านค้าให้ส่วนลดเงินสดมากกว่า {fmtBaht(result.extraCostVsZero)} บาท อาจคุ้มกว่าการผ่อน)
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import { useMemo, useState } from "react";
import { LineChart } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateDca } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function DcaClient() {
  const [monthlyInvest, setMonthlyInvest] = useState(5000);
  const [initialAmount, setInitialAmount] = useState(20000);
  const [years, setYears] = useState(15);
  const [annualReturn, setAnnualReturn] = useState(8);

  const result = useMemo(
    () => calculateDca(monthlyInvest, years, annualReturn, initialAmount),
    [monthlyInvest, years, annualReturn, initialAmount]
  );

  const principalPct =
    result.finalValue > 0
      ? Math.round((result.totalPrincipal / result.finalValue) * 100)
      : 100;
  const profitSharePct = Math.max(0, 100 - principalPct);

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="จำลองพอร์ตลงทุน DCA รายเดือน"
      description="จำลองพลังดอกเบี้ยทบต้นจากการลงทุนสม่ำเสมอทุกเดือน พร้อมตารางมูลค่าพอร์ตแยกทีละปี"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <LineChart className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              แผนลงทุน DCA
            </h2>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ลงทุนต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlyInvest}
                onChange={(e) =>
                  setMonthlyInvest(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                เงินลงทุนตั้งต้น (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={initialAmount}
                onChange={(e) =>
                  setInitialAmount(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ระยะเวลาลงทุน (ปี) — {years} ปี
              </label>
              <input
                type="range"
                min={1}
                max={40}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ผลตอบแทนคาดหวัง (%/ปี)
              </label>
              <input
                type="number"
                min={0}
                max={30}
                step={0.5}
                value={annualReturn}
                onChange={(e) =>
                  setAnnualReturn(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[3, 6, 8, 10].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setAnnualReturn(r)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      annualReturn === r
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {r}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  มูลค่าพอร์ตสุดท้าย ({years} ปี)
                </div>
                <div className="mt-1 text-2xl font-bold text-teal-900 dark:text-teal-100">
                  {fmtBaht(result.finalValue)} ฿
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  เงินต้นสะสมทั้งหมด
                </div>
                <div className="mt-1 text-xl font-bold text-slate-800 dark:text-slate-200">
                  {fmtBaht(result.totalPrincipal)} ฿
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  กำไรจากผลตอบแทนทบต้น
                </div>
                <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                  +{fmtBaht(result.totalProfit)} ฿ ({result.profitPct}%)
                </div>
              </div>
            </div>

            {/* Proportion Bar */}
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>เงินต้น {principalPct}%</span>
                <span>กำไรทบต้น {profitSharePct}%</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="bg-teal-700 transition-all"
                  style={{ width: `${principalPct}%` }}
                />
                <div
                  className="bg-amber-500 transition-all"
                  style={{ width: `${profitSharePct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Yearly Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="max-h-[340px] overflow-auto">
              <table className="w-full text-left text-xs">
                <thead className="sticky top-0 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">ปีที่</th>
                    <th className="px-4 py-2.5 text-right font-semibold">เงินต้นสะสม</th>
                    <th className="px-4 py-2.5 text-right font-semibold">กำไรสะสม</th>
                    <th className="px-4 py-2.5 text-right font-semibold">มูลค่าพอร์ตรวม</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {result.yearlyBreakdown.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-200">
                        ปีที่ {row.year}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                        {fmtBaht(row.totalPrincipal)}
                      </td>
                      <td className="px-4 py-2 text-right font-mono font-medium text-amber-700 dark:text-amber-400">
                        +{fmtBaht(row.totalProfit)}
                      </td>
                      <td className="px-4 py-2 text-right font-mono font-bold text-teal-800 dark:text-teal-300">
                        {fmtBaht(row.portfolioValue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

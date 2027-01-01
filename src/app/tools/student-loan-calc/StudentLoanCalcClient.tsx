"use client";

import { useState } from "react";
import { BookMarked } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateStudentLoanSchedule } from "@/lib/workUniCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น กรุณาตรวจสอบยอดจริงกับหน่วยงานที่เกี่ยวข้อง";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function StudentLoanCalcClient() {
  const [principal, setPrincipal] = useState(200000);
  const [years, setYears] = useState<5 | 10 | 15>(15);
  const [interestRate, setInterestRate] = useState(1);

  const result = calculateStudentLoanSchedule(principal, years, interestRate);

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณตารางผ่อนชำระหนี้ กยศ."
      description="แสดงตารางผ่อนชำระ กยศ. ตามอัตราร้อยละเงินต้นมาตรฐาน (15 / 10 / 5 ปี) พร้อมดอกเบี้ย 1% และยอดเฉลี่ยต่อเดือน/ต่อวัน"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="space-y-5">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                ข้อมูลยอดหนี้ กยศ.
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ยอดเงินต้นคงค้างทั้งหมด (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={principal}
                  onChange={(e) =>
                    setPrincipal(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  แผนระยะเวลาผ่อนชำระ
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {([15, 10, 5] as const).map((y) => (
                    <button
                      key={y}
                      type="button"
                      onClick={() => setYears(y)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        years === y
                          ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                          : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {y} ปี {y === 15 ? "(มาตรฐาน)" : ""}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อัตราดอกเบี้ยต่อปี (% — มาตรฐาน 1%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={5}
                  step={0.25}
                  value={interestRate}
                  onChange={(e) =>
                    setInterestRate(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                ยอดชำระรวมตลอดสัญญา
              </div>
              <div className="mt-1 text-2xl font-bold text-teal-900 dark:text-teal-100">
                {fmtBaht(result.grandTotal)} ฿
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500">เงินต้นรวม</div>
              <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.totalPrincipal)} ฿
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                ดอกเบี้ยรวมโดยประมาณ
              </div>
              <div className="mt-1 text-2xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.totalInterest)} ฿
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">งวดปีที่</th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">อัตรา (%)</th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">เงินต้น (฿)</th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">ดอกเบี้ย (฿)</th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">รวมต่อปี (฿)</th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">เฉลี่ย/เดือน (฿)</th>
                  <th className="px-3.5 py-2.5 text-right font-semibold">เฉลี่ย/วัน (฿)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {result.rows.map((r) => (
                  <tr key={r.year} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-3.5 py-2 font-semibold text-slate-800 dark:text-slate-200">
                      ปีที่ {r.year}
                    </td>
                    <td className="px-3.5 py-2 text-right font-mono text-slate-600 dark:text-slate-300">
                      {r.ratePct}%
                    </td>
                    <td className="px-3.5 py-2 text-right font-mono text-slate-800 dark:text-slate-200">
                      {fmtBaht(r.principalDue)}
                    </td>
                    <td className="px-3.5 py-2 text-right font-mono text-amber-700 dark:text-amber-400">
                      {fmtBaht(r.interestDue)}
                    </td>
                    <td className="px-3.5 py-2 text-right font-mono font-bold text-teal-800 dark:text-teal-300">
                      {fmtBaht(r.yearlyTotal)}
                    </td>
                    <td className="px-3.5 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                      {fmtBaht(r.monthlyAvg)}
                    </td>
                    <td className="px-3.5 py-2 text-right font-mono text-slate-500 dark:text-slate-400">
                      {fmtBaht(r.dailyAvg)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

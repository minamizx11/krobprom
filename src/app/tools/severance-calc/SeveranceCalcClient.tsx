"use client";

import { useMemo, useState } from "react";
import { Scale } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateSeverancePay } from "@/lib/laborLandBizCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้นตามเกณฑ์ทั่วไป กรุณาตรวจสอบกับหน่วยงานที่เกี่ยวข้องก่อนทำธุรกรรมจริง";

const TIERS_TABLE = [
  { range: "ครบ 120 วัน แต่ไม่ครบ 1 ปี", days: 30 },
  { range: "ครบ 1 ปี แต่ไม่ครบ 3 ปี", days: 90 },
  { range: "ครบ 3 ปี แต่ไม่ครบ 6 ปี", days: 180 },
  { range: "ครบ 6 ปี แต่ไม่ครบ 10 ปี", days: 240 },
  { range: "ครบ 10 ปี แต่ไม่ครบ 20 ปี", days: 300 },
  { range: "ครบ 20 ปีขึ้นไป", days: 400 },
];

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function SeveranceCalcClient() {
  const [monthlyWage, setMonthlyWage] = useState(35000);
  const [serviceYears, setServiceYears] = useState(4);
  const [serviceMonths, setServiceMonths] = useState(6);
  const [withoutNotice, setWithoutNotice] = useState(true);
  const [noticeDays, setNoticeDays] = useState(30);

  const result = useMemo(
    () =>
      calculateSeverancePay(
        monthlyWage,
        serviceYears,
        serviceMonths,
        withoutNotice,
        noticeDays
      ),
    [monthlyWage, serviceYears, serviceMonths, withoutNotice, noticeDays]
  );

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณค่าชดเชยเลิกจ้าง (พ.ร.บ.แรงงาน ม.118)"
      description="คำนวณค่าชดเชยตามอายุงานทั้ง 6 ขั้น (30–400 วัน) จากค่าจ้างรายวัน พร้อมตัวเลือกค่าสินจ้างแทนการบอกกล่าวล่วงหน้า"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Scale className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลค่าจ้าง & อายุงาน
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ค่าจ้าง / เงินเดือนสุดท้าย (บาท/เดือน)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyWage}
                onChange={(e) => setMonthlyWage(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                ค่าจ้างเฉลี่ยต่อวัน (÷30): {fmtBaht(result.dailyWage)} บาท/วัน
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อายุงาน (ปี)
                </label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={serviceYears}
                  onChange={(e) =>
                    setServiceYears(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เศษเดือน (0–11 เดือน)
                </label>
                <input
                  type="number"
                  min={0}
                  max={11}
                  value={serviceMonths}
                  onChange={(e) =>
                    setServiceMonths(Math.max(0, Math.min(11, Number(e.target.value))))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={withoutNotice}
                  onChange={(e) => setWithoutNotice(e.target.checked)}
                  className="h-4 w-4 rounded accent-teal-700"
                />
                ถูกเลิกจ้างทันทีโดยไม่ได้บอกกล่าวล่วงหน้า (ค่าตกใจ)
              </label>

              {withoutNotice && (
                <div className="mt-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    จำนวนวันบอกกล่าวล่วงหน้า (ปกติ 30 วัน / 1 งวดจ่ายค่าจ้าง)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={noticeDays}
                    onChange={(e) =>
                      setNoticeDays(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ยอดเงินชดเชยที่พึงได้รับโดยประมาณรวมทั้งหมด
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.totalReceivable)} บาท
            </div>
            <p className="mt-1.5 text-xs font-medium text-teal-800 dark:text-teal-300">
              เกณฑ์ที่เข้าเงื่อนไข: {result.tierLabel}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-teal-200/70 pt-3 text-xs dark:border-teal-800/70">
              <div>
                <span className="text-slate-600 dark:text-slate-400">
                  ค่าชดเชย ม.118 ({result.severanceDays} วัน)
                </span>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.severanceAmount)} ฿
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">
                  ค่าสินจ้างแทนการบอกกล่าวล่วงหน้า
                </span>
                <div className="text-base font-bold text-amber-700 dark:text-amber-400">
                  {fmtBaht(result.noticePayAmount)} ฿
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-4 py-3 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
              ตารางอัตราค่าชดเชยตาม พ.ร.บ.คุ้มครองแรงงาน มาตรา 118
            </div>
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {TIERS_TABLE.map((t) => {
                  const active = result.severanceDays === t.days;
                  return (
                    <tr
                      key={t.days}
                      className={
                        active
                          ? "bg-teal-50/80 font-semibold text-teal-900 dark:bg-teal-950/60 dark:text-teal-200"
                          : "text-slate-700 dark:text-slate-300"
                      }
                    >
                      <td className="px-4 py-2.5">{t.range}</td>
                      <td className="px-4 py-2.5 text-right font-mono">
                        {t.days} วัน
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

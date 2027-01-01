"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { compareJobOffers, type JobOfferInput } from "@/lib/workUniCalc";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function SalaryRaiseCalcClient() {
  const [current, setCurrent] = useState<JobOfferInput>({
    monthlySalary: 35000,
    bonusMonths: 2,
    monthlyAllowance: 1000,
    monthlyCommuteCost: 2500,
  });
  const [nextJob, setNextJob] = useState<JobOfferInput>({
    monthlySalary: 45000,
    bonusMonths: 1,
    monthlyAllowance: 2000,
    monthlyCommuteCost: 3500,
  });

  const result = compareJobOffers(current, nextJob);

  const renderOfferCard = (
    title: string,
    offer: JobOfferInput,
    onChange: (next: JobOfferInput) => void
  ) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-slate-100">
        {title}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            เงินเดือน (บาท/เดือน)
          </label>
          <input
            type="number"
            min={0}
            step={1000}
            value={offer.monthlySalary}
            onChange={(e) =>
              onChange({ ...offer, monthlySalary: Math.max(0, Number(e.target.value)) })
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            โบนัสเฉลี่ย (เดือน/ปี)
          </label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={offer.bonusMonths}
            onChange={(e) =>
              onChange({ ...offer, bonusMonths: Math.max(0, Number(e.target.value)) })
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            เบี้ยเลี้ยง/สวัสดิการ (บาท/เดือน)
          </label>
          <input
            type="number"
            min={0}
            step={500}
            value={offer.monthlyAllowance}
            onChange={(e) =>
              onChange({
                ...offer,
                monthlyAllowance: Math.max(0, Number(e.target.value)),
              })
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            ค่าเดินทาง/จอดรถ (บาท/เดือน)
          </label>
          <input
            type="number"
            min={0}
            step={500}
            value={offer.monthlyCommuteCost}
            onChange={(e) =>
              onChange({
                ...offer,
                monthlyCommuteCost: Math.max(0, Number(e.target.value)),
              })
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
      </div>
    </div>
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณปรับฐานเงินเดือน & เทียบข้อเสนองานใหม่"
      description="เปรียบเทียบรายได้รวมสุทธิต่อปี (รวมโบนัสและสวัสดิการ หักค่าเดินทาง) เพื่อตัดสินใจย้ายงานอย่างคุ้มค่า"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-2">
          {renderOfferCard("งานปัจจุบัน (Current)", current, setCurrent)}
          {renderOfferCard("ข้อเสนองานใหม่ (New Offer)", nextJob, setNextJob)}
        </div>

        <div
          className={`rounded-2xl border p-6 ${
            result.isNewBetter
              ? "border-teal-200 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40"
              : "border-amber-200 bg-amber-50/70 dark:border-amber-800/60 dark:bg-amber-950/30"
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-800 dark:text-teal-300">
            <ArrowUpRight className="h-4 w-4" />
            สรุปส่วนต่างแพ็กเกจสุทธิ
          </div>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                งานเดิมสุทธิต่อปี
              </div>
              <div className="mt-0.5 text-xl font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.currentAnnualNet)} ฿
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                งานใหม่สุทธิต่อปี
              </div>
              <div className="mt-0.5 text-xl font-bold text-teal-800 dark:text-teal-200">
                {fmtBaht(result.newAnnualNet)} ฿
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                ส่วนต่างต่อปี (% เปลี่ยนแปลง)
              </div>
              <div
                className={`mt-0.5 text-2xl font-bold ${
                  result.annualDiff >= 0
                    ? "text-teal-700 dark:text-teal-300"
                    : "text-amber-700 dark:text-amber-400"
                }`}
              >
                {result.annualDiff >= 0 ? "+" : ""}
                {fmtBaht(result.annualDiff)} ฿ ({result.percentChange >= 0 ? "+" : ""}
                {result.percentChange}%)
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                เฉลี่ย {result.monthlyDiff >= 0 ? "+" : ""}
                {fmtBaht(result.monthlyDiff)} บาท/เดือน
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

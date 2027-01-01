"use client";

import React, { useMemo, useState } from "react";
import { PiggyBank, Target, TrendingUp } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateFutureSaving,
  calculateRequiredMonthlySaving,
} from "@/lib/savingCalc";

type SavingMode = "find-monthly" | "find-future";

const GOAL_PRESETS = [
  { label: "กองทุนฉุกเฉิน 6 เดือน", target: "180000", years: 2, rate: "2.0" },
  { label: "ทริปเที่ยวญี่ปุ่น", target: "80000", years: 1, rate: "1.5" },
  { label: "เงินดาวน์บ้าน / คอนโด", target: "600000", years: 5, rate: "4.0" },
];

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function SavingGoalClient() {
  const [mode, setMode] = useState<SavingMode>("find-monthly");
  const [targetAmount, setTargetAmount] = useState<string>("180000");
  const [monthlyDeposit, setMonthlyDeposit] = useState<string>("5000");
  const [initialAmount, setInitialAmount] = useState<string>("10000");
  const [annualRate, setAnnualRate] = useState<string>("2.5");
  const [years, setYears] = useState<number>(3);

  const targetRes = useMemo(
    () =>
      calculateRequiredMonthlySaving({
        targetAmount: Number(targetAmount) || 0,
        initialAmount: Number(initialAmount) || 0,
        annualRatePct: Number(annualRate) || 0,
        years,
      }),
    [targetAmount, initialAmount, annualRate, years]
  );

  const futureRes = useMemo(
    () =>
      calculateFutureSaving({
        monthlyDeposit: Number(monthlyDeposit) || 0,
        initialAmount: Number(initialAmount) || 0,
        annualRatePct: Number(annualRate) || 0,
        years,
      }),
    [monthlyDeposit, initialAmount, annualRate, years]
  );

  const activeSchedule =
    mode === "find-monthly"
      ? targetRes.yearlySchedule
      : futureRes.yearlySchedule;
  const totalPrincipal =
    mode === "find-monthly"
      ? targetRes.totalPrincipal
      : futureRes.totalPrincipal;
  const totalInterest =
    mode === "find-monthly"
      ? targetRes.totalInterest
      : futureRes.totalInterest;
  const finalBalance =
    mode === "find-monthly" ? targetRes.finalBalance : futureRes.finalBalance;

  const principalPct =
    finalBalance > 0 ? Math.round((totalPrincipal / finalBalance) * 100) : 100;
  const interestPct = Math.max(0, 100 - principalPct);

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="วางแผนออมเงิน & ดอกเบี้ยทบต้น"
      description="สลับได้ 2 โหมด ทั้งคำนวณว่าต้องออมเดือนละกี่บาทให้ถึงเป้าหมาย หรือจำลองเงินก้อนอนาคตจากการออมสม่ำเสมอพร้อมดอกเบี้ยทบต้นรายเดือน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Mode Switcher */}
          <div
            className="grid grid-cols-2 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "find-monthly"}
              onClick={() => setMode("find-monthly")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                mode === "find-monthly"
                  ? "bg-[#0F766E] text-white"
                  : "text-slate-600"
              }`}
            >
              <Target className="h-4 w-4" />
              หาค่างวดออมต่อเดือน
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "find-future"}
              onClick={() => setMode("find-future")}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors cursor-pointer ${
                mode === "find-future"
                  ? "bg-[#0F766E] text-white"
                  : "text-slate-600"
              }`}
            >
              <TrendingUp className="h-4 w-4" />
              หาเงินก้อนปลายทาง
            </button>
          </div>

          {/* Presets */}
          {mode === "find-monthly" && (
            <div className="flex flex-wrap gap-2">
              {GOAL_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setTargetAmount(p.target);
                    setYears(p.years);
                    setAnnualRate(p.rate);
                  }}
                  className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}

          {/* Form */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            {mode === "find-monthly" ? (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  เป้าหมายเงินก้อนที่ต้องการ (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ยอดออมต่อเดือน (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={monthlyDeposit}
                  onChange={(e) => setMonthlyDeposit(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
                />
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  เงินออมตั้งต้นที่มีอยู่ (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ผลตอบแทนคาดหวัง (% ต่อปี)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.25}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="saving-years">ระยะเวลาออม</label>
                <span className="text-[#0F766E]">{years} ปี</span>
              </div>
              <input
                id="saving-years"
                type="range"
                min={1}
                max={30}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right: Output & Compound Bar */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                {mode === "find-monthly"
                  ? `ต้องออมสม่ำเสมอเดือนละ (${years} ปี)`
                  : `เงินก้อนปลายทางในอีก ${years} ปี`}
              </p>
              <p className="mt-1 text-3xl font-bold text-[#115E59]">
                {mode === "find-monthly"
                  ? `${fmt(targetRes.requiredMonthlyDeposit)} บาท / เดือน`
                  : `${fmt(finalBalance)} บาท`}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                เงินต้นที่ออมเอง {fmt(totalPrincipal)} บ. + ดอกเบี้ยทบต้น{" "}
                {fmt(totalInterest)} บ.
              </p>
            </div>
            <PiggyBank className="h-10 w-10 text-[#0F766E]" />
          </div>

          {/* Stacked Bar: Principal vs Compound Interest */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-[#1E293B]">
              สัดส่วนเงินต้น vs ดอกเบี้ยทบต้น
            </h3>

            <div className="h-8 w-full overflow-hidden rounded-xl bg-slate-100 flex">
              <div
                className="bg-[#0F766E] h-full flex items-center justify-center text-[11px] font-bold text-white transition-all"
                style={{ width: `${Math.max(10, principalPct)}%` }}
              >
                เงินต้น {principalPct}%
              </div>
              {interestPct > 0 && (
                <div
                  className="bg-[#D97706] h-full flex items-center justify-center text-[11px] font-bold text-white transition-all"
                  style={{ width: `${Math.max(8, interestPct)}%` }}
                >
                  ดอกเบี้ย {interestPct}%
                </div>
              )}
            </div>

            {/* Yearly Table */}
            <div className="max-h-72 overflow-y-auto border-t border-[#E2E8F0] pt-3">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-slate-500">
                    <th className="py-1.5 font-semibold">สิ้นปีที่</th>
                    <th className="py-1.5 text-right font-semibold">เงินต้นสะสม</th>
                    <th className="py-1.5 text-right font-semibold">ดอกเบี้ยสะสม</th>
                    <th className="py-1.5 text-right font-semibold">ยอดรวม (บาท)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-slate-700">
                  {activeSchedule.map((row) => (
                    <tr key={row.year}>
                      <td className="py-2 font-semibold">ปีที่ {row.year}</td>
                      <td className="py-2 text-right">{fmt(row.principalTotal)}</td>
                      <td className="py-2 text-right text-[#D97706] font-semibold">
                        +{fmt(row.interestTotal)}
                      </td>
                      <td className="py-2 text-right font-bold text-[#0F766E]">
                        {fmt(row.balance)}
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

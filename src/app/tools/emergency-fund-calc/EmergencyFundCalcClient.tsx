"use client";

import React, { useMemo, useState } from "react";
import { Copy, PiggyBank } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateEmergencyFund } from "@/lib/workWave20Calc";

export function EmergencyFundCalcClient() {
  const { showToast } = useToast();
  const [monthlyEssentialExpense, setMonthlyEssentialExpense] = useState(22000);
  const [targetMonths, setTargetMonths] = useState(6);
  const [currentSavings, setCurrentSavings] = useState(40000);
  const [monthlySavingContribution, setMonthlySavingContribution] = useState(8000);

  const res = useMemo(
    () =>
      calculateEmergencyFund({
        monthlyEssentialExpense,
        targetMonths,
        currentSavings,
        monthlySavingContribution,
      }),
    [monthlyEssentialExpense, targetMonths, currentSavings, monthlySavingContribution]
  );

  const handleCopy = async () => {
    const text = [
      `🛡️ แผนเงินสำรองฉุกเฉิน (${targetMonths} เดือน)`,
      `• รายจ่ายจำเป็นต่อเดือน: ฿${monthlyEssentialExpense.toLocaleString("th-TH")}`,
      `• เป้าหมายเงินสำรอง: ฿${res.targetAmount.toLocaleString("th-TH")}`,
      `• มีอยู่แล้ว: ฿${currentSavings.toLocaleString("th-TH")} (${res.progressPercent}%)`,
      `• ต้องออมเพิ่มอีก: ฿${res.gapAmount.toLocaleString("th-TH")}`,
      `• ระยะเวลาถึงเป้า (ออมเดือนละ ฿${monthlySavingContribution.toLocaleString("th-TH")}): ${res.monthsToGoal} เดือน`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกแผนเงินสำรองฉุกเฉินแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณเงินสำรองฉุกเฉิน 6–12 เดือน & แผนเก็บออม"
      description="คำนวณเป้าหมายเงินสำรองเผื่อเหตุฉุกเฉินหรือตกงาน พร้อมบอกจำนวนเดือนที่ต้องออมเพิ่มจนครบเป้า"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap gap-2">
            {[3, 6, 9, 12].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setTargetMonths(m)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold border cursor-pointer ${
                  targetMonths === m
                    ? "bg-[#0F766E] text-white border-[#0F766E]"
                    : "bg-white text-slate-700 border-[#CBD5E1]"
                }`}
              >
                {m} เดือน {m === 6 ? "(พนักงานประจำ)" : m === 12 ? "(ฟรีแลนซ์)" : ""}
              </button>
            ))}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                รายจ่ายจำเป็นขั้นต่ำต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyEssentialExpense}
                onChange={(e) => setMonthlyEssentialExpense(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
              <p className="text-[11px] text-slate-500 mt-1">ค่าเช่า/ผ่อนบ้าน ค่ากิน ค่าน้ำไฟ ค่าเดินทาง</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เงินสำรองที่มีอยู่แล้วตอนนี้ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={currentSavings}
                onChange={(e) => setCurrentSavings(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ยอดที่ตั้งใจออมเพิ่มต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlySavingContribution}
                onChange={(e) => setMonthlySavingContribution(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <PiggyBank className="h-5 w-5" />
            <h2 className="text-sm font-bold">เป้าหมายเงินสำรอง ({targetMonths} เดือน)</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2">
            <p className="text-xs font-semibold text-slate-500">เป้าหมายรวม</p>
            <p className="text-3xl font-extrabold text-[#0F766E]">
              ฿{res.targetAmount.toLocaleString("th-TH")}
            </p>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all"
                style={{ width: `${res.progressPercent}%` }}
              />
            </div>
            <p className="text-xs font-semibold text-slate-600">ทำได้แล้ว {res.progressPercent}%</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">ยังขาดอีก</p>
              <p className="text-base font-extrabold text-[#D97706]">
                ฿{res.gapAmount.toLocaleString("th-TH")}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">เวลาเก็บจนครบ</p>
              <p className="text-base font-extrabold text-[#1E293B]">
                {res.gapAmount === 0 ? "ครบเป้าแล้ว!" : `${res.monthsToGoal} เดือน`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกแผนเงินสำรองฉุกเฉิน
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

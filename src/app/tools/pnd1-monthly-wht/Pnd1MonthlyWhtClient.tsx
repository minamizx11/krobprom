"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateMonthlyPnd1 } from "@/lib/workWave17Calc";

export function Pnd1MonthlyWhtClient() {
  const [monthlySalary, setMonthlySalary] = useState(50000);
  const [pvdEmployeePercent, setPvdEmployeePercent] = useState(5);
  const [extraAnnualDeductions, setExtraAnnualDeductions] = useState(0);

  const res = useMemo(
    () => calculateMonthlyPnd1({ monthlySalary, pvdEmployeePercent, extraAnnualDeductions }),
    [monthlySalary, pvdEmployeePercent, extraAnnualDeductions]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="คำนวณภาษีหัก ณ ที่จ่าย ภ.ง.ด.1 รายเดือน"
      description="ประมาณการภาษีเงินเดือนที่ HR หักส่งทุกเดือน พร้อมประกันสังคม (ม.33) และ PVD เพื่อดูเงินเดือนรับสุทธิเข้าบัญชี"
      disclaimer="คำนวณตามสูตรประมาณการ ภ.ง.ด.1 มาตรฐาน (เงินเดือน×12 หักค่าใช้จ่าย 50% สูงสุด 100,000 + ลดหย่อนส่วนตัว 60,000 + ประกันสังคม + PVD) ไม่รวมโบนัสหรือรายได้พิเศษรายเดือน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือน (บาท/เดือน)</label>
            <input
              type="number"
              min={0}
              step={1000}
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">หัก PVD ฝั่งพนักงาน (%)</label>
              <input
                type="number"
                min={0}
                max={15}
                value={pvdEmployeePercent}
                onChange={(e) => setPvdEmployeePercent(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ลดหย่อนแจ้ง ล.ย.01 เพิ่ม/ปี (บาท)</label>
              <input
                type="number"
                min={0}
                step={5000}
                value={extraAnnualDeductions}
                onChange={(e) => setExtraAnnualDeductions(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-2">
            <div className="text-xs font-bold uppercase text-[#0F766E]">เงินเดือนรับสุทธิโดยประมาณ / เดือน</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{fmt(res.estimatedNetMonthly)} ฿</div>
            <div className="text-sm text-slate-700">
              เงินได้สุทธิทั้งปี {fmt(res.taxableIncome)} ฿ • ภาษีทั้งปีประมาณ {fmt(res.annualTax)} ฿
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <div className="text-xs text-[#B45309]">หัก ภ.ง.ด.1 / เดือน</div>
              <div className="mt-1 text-lg font-extrabold text-[#B45309]">-{fmt(res.monthlyWht)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ประกันสังคม (ม.33)</div>
              <div className="mt-1 text-lg font-bold text-[#1E293B]">-{fmt(res.monthlySso)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">หัก PVD / เดือน</div>
              <div className="mt-1 text-lg font-bold text-[#0F766E]">-{fmt(res.monthlyPvd)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

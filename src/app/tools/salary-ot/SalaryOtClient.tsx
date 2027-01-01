"use client";

import React, { useMemo, useState } from "react";
import { Wallet, Clock, ShieldCheck } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateSalaryAndOt,
  type HolidayWorkRate,
  type SsoWageCap,
} from "@/lib/salaryOtCalc";

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function SalaryOtClient() {
  const [monthlySalary, setMonthlySalary] = useState<string>("35000");
  const [otherAllowance, setOtherAllowance] = useState<string>("2000");
  const [ssoCap, setSsoCap] = useState<SsoWageCap>(17500);
  const [pvdPercent, setPvdPercent] = useState<number>(5);

  const [otWeekdayHours, setOtWeekdayHours] = useState<string>("10");
  const [otHolidayHours, setOtHolidayHours] = useState<string>("0");
  const [holidayWorkRate, setHolidayWorkRate] = useState<HolidayWorkRate>(1);
  const [otHolidayOvertimeHours, setOtHolidayOvertimeHours] = useState<string>("0");

  const res = useMemo(
    () =>
      calculateSalaryAndOt({
        monthlySalary: Number(monthlySalary) || 0,
        otherAllowance: Number(otherAllowance) || 0,
        ssoCap,
        pvdPercent,
        otWeekdayHours: Number(otWeekdayHours) || 0,
        otHolidayHours: Number(otHolidayHours) || 0,
        holidayWorkRate,
        otHolidayOvertimeHours: Number(otHolidayOvertimeHours) || 0,
      }),
    [
      monthlySalary,
      otherAllowance,
      ssoCap,
      pvdPercent,
      otWeekdayHours,
      otHolidayHours,
      holidayWorkRate,
      otHolidayOvertimeHours,
    ]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณเงินเดือนสุทธิ & ค่า OT"
      description="จำลองสลิปเงินเดือนรายรับ-รายหัก เลือกเพดานฐานเงินเดือนประกันสังคม (15,000 หรือ 17,500 บาท), กองทุนสำรองเลี้ยงชีพ (PVD) และคำนวณค่าล่วงเวลา OT ตามกฎหมายแรงงานไทย"
      disclaimer="ภาษีหัก ณ ที่จ่ายรายเดือนเป็นการประมาณการจากรายได้ทั้งปีหักค่าใช้จ่ายและลดหย่อนพื้นฐานเท่านั้น ยอดจริงในสลิปอาจต่างเล็กน้อยตามนโยบายบริษัทและค่าลดหย่อนเพิ่มเติมของคุณ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Wallet className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ข้อมูลเงินเดือนและรายการหัก
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ฐานเงินเดือน (บาท/เดือน)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={monthlySalary}
                  onChange={(e) => setMonthlySalary(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่าตำแหน่ง / เบี้ยเลี้ยง (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={otherAllowance}
                  onChange={(e) => setOtherAllowance(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-semibold"
                />
              </div>
            </div>

            {/* SSO Cap */}
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                เพดานฐานเงินเดือนประกันสังคม (5%)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSsoCap(15000)}
                  className={`rounded-xl border p-2.5 text-xs font-bold cursor-pointer ${
                    ssoCap === 15000
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  ฐาน 15,000 บ. (สูงสุด 750 บ.)
                </button>
                <button
                  type="button"
                  onClick={() => setSsoCap(17500)}
                  className={`rounded-xl border p-2.5 text-xs font-bold cursor-pointer ${
                    ssoCap === 17500
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  ฐาน 17,500 บ. (สูงสุด 875 บ.)
                </button>
              </div>
            </div>

            {/* PVD Slider */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="pvd-slider">กองทุนสำรองเลี้ยงชีพ (PVD)</label>
                <span className="text-[#0F766E]">
                  {pvdPercent}% ({fmt(res.pvdDeduction)} บ.)
                </span>
              </div>
              <input
                id="pvd-slider"
                type="range"
                min={0}
                max={15}
                value={pvdPercent}
                onChange={(e) => setPvdPercent(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>

          {/* OT Calculator */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  คำนวณค่าล่วงเวลา (OT)
                </h2>
              </div>
              <span className="text-xs font-semibold text-[#0F766E]">
                ฐานชั่วโมงละ {fmt(res.hourlyBaseRate)} บ.
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  OT วันทำงาน (1.5×)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={otWeekdayHours}
                  onChange={(e) => setOtWeekdayHours(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  = {fmt(res.otWeekdayPay)} บ.
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ทำงานวันหยุด ({holidayWorkRate}×)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={otHolidayHours}
                  onChange={(e) => setOtHolidayHours(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  = {fmt(res.otHolidayPay)} บ.
                </p>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  OT วันหยุด (3×)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={otHolidayOvertimeHours}
                  onChange={(e) => setOtHolidayOvertimeHours(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  = {fmt(res.otHolidayOvertimePay)} บ.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-600">
                ประเภทพนักงาน (สำหรับเรตทำงานวันหยุด):
              </span>
              <button
                type="button"
                onClick={() => setHolidayWorkRate(1)}
                className={`rounded-lg border px-2.5 py-1 font-semibold cursor-pointer ${
                  holidayWorkRate === 1
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                รายเดือน (1×)
              </button>
              <button
                type="button"
                onClick={() => setHolidayWorkRate(2)}
                className={`rounded-lg border px-2.5 py-1 font-semibold cursor-pointer ${
                  holidayWorkRate === 2
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                รายวัน (2×)
              </button>
            </div>
          </div>
        </div>

        {/* Right: Payslip Summary */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#115E59]">
                สลิปสรุปเงินเดือนสุทธิ (จำลอง)
              </h2>
              <ShieldCheck className="h-5 w-5 text-[#0F766E]" />
            </div>

            <div className="rounded-2xl bg-[#0F766E] p-5 text-white">
              <p className="text-xs text-[#CCFBF1]">เงินเข้าบัญชีสุทธิโดยประมาณ</p>
              <p className="mt-1 text-3xl font-bold">
                {fmt(res.netTakeHome)} บาท
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2.5 text-xs sm:text-sm">
              <p className="font-bold text-[#0F766E]">รายรับรวม</p>
              <div className="flex justify-between text-slate-600">
                <span>ฐานเงินเดือน</span>
                <span>{fmt(res.monthlySalary)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ค่าล่วงเวลา (OT) รวม</span>
                <span>{fmt(res.totalOtPay)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ค่าตำแหน่ง / เบี้ยเลี้ยง</span>
                <span>{fmt(Number(otherAllowance) || 0)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 font-bold text-[#1E293B]">
                <span>รวมรายรับ</span>
                <span>{fmt(res.grossIncome)} บาท</span>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#FDE68A] p-4 space-y-2.5 text-xs sm:text-sm">
              <p className="font-bold text-[#B45309]">รายการหัก</p>
              <div className="flex justify-between text-slate-600">
                <span>ประกันสังคม (ฐาน {ssoCap.toLocaleString("th-TH")})</span>
                <span className="text-[#B45309]">−{fmt(res.ssoDeduction)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>กองทุนสำรองเลี้ยงชีพ ({pvdPercent}%)</span>
                <span className="text-[#B45309]">−{fmt(res.pvdDeduction)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ภาษีหัก ณ ที่จ่ายประมาณการ</span>
                <span className="text-[#B45309]">
                  −{fmt(res.estimatedMonthlyTax)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 font-bold text-[#B45309]">
                <span>รวมรายการหัก</span>
                <span>−{fmt(res.totalDeductions)} บาท</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

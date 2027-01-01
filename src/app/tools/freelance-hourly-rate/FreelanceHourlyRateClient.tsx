"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateFreelanceRate } from "@/lib/workWave19Calc";

export function FreelanceHourlyRateClient() {
  const { showToast } = useToast();
  const [targetMonthlyNetIncome, setTargetMonthlyNetIncome] = useState(50000);
  const [monthlyOverhead, setMonthlyOverhead] = useState(8000);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(25);
  const [vacationWeeksPerYear, setVacationWeeksPerYear] = useState(4);
  const [taxAndBufferPercent, setTaxAndBufferPercent] = useState(15);

  const res = useMemo(
    () =>
      calculateFreelanceRate({
        targetMonthlyNetIncome,
        monthlyOverhead,
        billableHoursPerWeek,
        vacationWeeksPerYear,
        taxAndBufferPercent,
      }),
    [
      targetMonthlyNetIncome,
      monthlyOverhead,
      billableHoursPerWeek,
      vacationWeeksPerYear,
      taxAndBufferPercent,
    ]
  );

  const handleCopy = async () => {
    const text = [
      "💼 สรุปเรตค่าตัวฟรีแลนซ์ที่แนะนำ",
      `• เป้าหมายรายได้สุทธิ: ${targetMonthlyNetIncome.toLocaleString("th-TH")} บ./เดือน`,
      `• ค่าใช้จ่ายแฝง (ซอฟต์แวร์/ไฟ/เน็ต): ${monthlyOverhead.toLocaleString("th-TH")} บ./เดือน`,
      `• ชั่วโมงเก็บเงินได้จริง: ${res.billableHoursPerYear.toLocaleString("th-TH")} ชม./ปี`,
      `• เรตขั้นต่ำรายชั่วโมง: ${res.hourlyRate.toLocaleString("th-TH")} บาท/ชั่วโมง`,
      `• เรตขั้นต่ำรายวัน (8 ชม.): ${res.dailyRate.toLocaleString("th-TH")} บาท/วัน`,
      `• เป้ารายรับรวมที่ต้องหาได้: ${res.monthlyGrossNeeded.toLocaleString("th-TH")} บ./เดือน`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกสรุปเรตฟรีแลนซ์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณเรตค่าตัวฟรีแลนซ์ (รายชั่วโมง / รายวัน)"
      description="คำนวณค่าแรงขั้นต่ำที่ควรคิดลูกค้าโดยรวมต้นทุนแฝง วันลาพัก และภาษีสำรอง เพื่อให้เหลือรายได้สุทธิตามเป้าจริง"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                รายได้สุทธิที่อยากเหลือต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={targetMonthlyNetIncome}
                onChange={(e) => setTargetMonthlyNetIncome(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ค่าใช้จ่ายแฝงรายเดือน (เน็ต/ไฟ/ซอฟต์แวร์)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlyOverhead}
                onChange={(e) => setMonthlyOverhead(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ชั่วโมงทำงานที่เก็บเงินได้จริง / สัปดาห์
              </label>
              <input
                type="number"
                min={5}
                max={60}
                value={billableHoursPerWeek}
                onChange={(e) => setBillableHoursPerWeek(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
              <p className="text-[11px] text-slate-500 mt-1">ปกติอยู่ที่ 20–30 ชม. (ที่เหลือคือคุยลูกค้า/ทำบัญชี)</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                วันหยุดพักผ่อน / ลาป่วย (สัปดาห์ต่อปี)
              </label>
              <input
                type="number"
                min={0}
                max={20}
                value={vacationWeeksPerYear}
                onChange={(e) => setVacationWeeksPerYear(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                สำรองภาษี + กองทุนฉุกเฉิน ({taxAndBufferPercent}%)
              </label>
              <input
                type="range"
                min={0}
                max={40}
                step={1}
                value={taxAndBufferPercent}
                onChange={(e) => setTaxAndBufferPercent(Number(e.target.value))}
                className="w-full accent-[#0F766E]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <Calculator className="h-5 w-5" />
            <h2 className="text-sm font-bold">เรตค่าตัวขั้นต่ำที่แนะนำ</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
              <p className="text-xs font-semibold text-slate-500">รายชั่วโมง</p>
              <p className="text-2xl font-extrabold text-[#0F766E]">
                ฿{res.hourlyRate.toLocaleString("th-TH")}
              </p>
              <p className="text-[11px] text-slate-400">บาท / ชั่วโมง</p>
            </div>
            <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
              <p className="text-xs font-semibold text-slate-500">รายวัน (8 ชม.)</p>
              <p className="text-2xl font-extrabold text-[#1E293B]">
                ฿{res.dailyRate.toLocaleString("th-TH")}
              </p>
              <p className="text-[11px] text-slate-400">บาท / วัน</p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 text-xs space-y-1.5 text-slate-600">
            <div className="flex justify-between">
              <span>เป้ารายรับรวมต่อเดือน (ก่อนหักภาษี)</span>
              <span className="font-bold text-[#1E293B]">
                ฿{res.monthlyGrossNeeded.toLocaleString("th-TH")}
              </span>
            </div>
            <div className="flex justify-between">
              <span>เป้ารายรับรวมต่อปี</span>
              <span className="font-bold text-[#1E293B]">
                ฿{res.targetAnnualRevenue.toLocaleString("th-TH")}
              </span>
            </div>
            <div className="flex justify-between">
              <span>ชั่วโมงเก็บเงินได้จริงทั้งปี</span>
              <span className="font-bold text-[#0F766E]">
                {res.billableHoursPerYear.toLocaleString("th-TH")} ชม.
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกสรุปเรตฟรีแลนซ์
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

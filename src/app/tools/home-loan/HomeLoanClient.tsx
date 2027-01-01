"use client";

import React, { useMemo, useState } from "react";
import { Home, TrendingDown, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateHomeLoan } from "@/lib/loanCalc";

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function formatYearsMonths(totalMonths: number): string {
  const y = Math.floor(totalMonths / 12);
  const m = totalMonths % 12;
  if (y === 0) return `${m} เดือน`;
  if (m === 0) return `${y} ปี`;
  return `${y} ปี ${m} เดือน`;
}

export function HomeLoanClient() {
  const [principal, setPrincipal] = useState<string>("3000000");
  const [years, setYears] = useState<number>(30);
  const [rate1To3, setRate1To3] = useState<string>("3.25");
  const [rate4Plus, setRate4Plus] = useState<string>("5.75");
  const [extraMonthly, setExtraMonthly] = useState<number>(5000);

  const res = useMemo(
    () =>
      calculateHomeLoan({
        principal: Number(principal) || 0,
        years,
        rateYear1To3: Number(rate1To3) || 0,
        rateYear4Plus: Number(rate4Plus) || 0,
        extraMonthlyPayment: extraMonthly,
      }),
    [principal, years, rate1To3, rate4Plus, extraMonthly]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณผ่อนบ้าน & โปะบ้านลดดอก"
      description="จำลองตารางผ่อนสินเชื่อบ้านแบบลดต้นลดดอก 2 ช่วงอัตราดอกเบี้ย (ปี 1–3 และปี 4+) แล้วลองเลื่อนสไลเดอร์โปะเพิ่มรายเดือนเพื่อเห็นพลังของการลดดอกเบี้ย"
      disclaimer="เป็นการจำลองเบื้องต้นแบบคิดดอกเบี้ยรายเดือน ค่างวดจริงของแต่ละธนาคารอาจแตกต่างกันตามจำนวนวันในแต่ละเดือนและการปรับอัตราดอกเบี้ย MRR/MLR"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Home className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ข้อมูลสินเชื่อบ้าน
              </h2>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                วงเงินกู้ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={100000}
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="home-years">ระยะเวลากู้</label>
                <span className="text-[#0F766E]">{years} ปี</span>
              </div>
              <input
                id="home-years"
                type="range"
                min={5}
                max={40}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ดอกเบี้ยปีที่ 1–3 (% ต่อปี)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={rate1To3}
                  onChange={(e) => setRate1To3(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ดอกเบี้ยปีที่ 4+ (% ต่อปี)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={rate4Plus}
                  onChange={(e) => setRate4Plus(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-4">
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                <label htmlFor="home-extra">โปะเพิ่มทุกเดือน (บาท/เดือน)</label>
                <span className="rounded-lg bg-[#F0FDFA] border border-[#99F6E4] px-2 py-0.5 text-sm font-bold text-[#0F766E]">
                  +{fmt(extraMonthly)} บ.
                </span>
              </div>
              <input
                id="home-extra"
                type="range"
                min={0}
                max={50000}
                step={1000}
                value={extraMonthly}
                onChange={(e) => setExtraMonthly(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>ไม่โปะ</span>
                <span>25,000 บ.</span>
                <span>50,000 บ.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-7 space-y-5">
          {/* Highlight Savings Card */}
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              <Sparkles className="h-4 w-4" />
              ผลลัพธ์เมื่อโปะเพิ่มเดือนละ {fmt(extraMonthly)} บาท
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
                <p className="text-xs text-slate-500">ประหยัดดอกเบี้ยได้ทั้งหมด</p>
                <p className="mt-1 text-2xl font-bold text-[#0F766E]">
                  {fmt(res.interestSaved)} บาท
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
                <p className="text-xs text-slate-500">ผ่อนหมดเร็วขึ้น</p>
                <p className="mt-1 text-2xl font-bold text-[#115E59]">
                  {formatYearsMonths(res.monthsSaved)}
                </p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-[#1E293B]">
              <TrendingDown className="h-5 w-5 text-[#0F766E]" />
              <span>เปรียบเทียบผ่อนปกติ vs โปะเพิ่มรายเดือน</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-slate-500">
                    <th className="py-2 font-semibold">รายการ</th>
                    <th className="py-2 text-right font-semibold">ผ่อนปกติ</th>
                    <th className="py-2 text-right font-semibold text-[#0F766E]">
                      โปะเพิ่ม (+{fmt(extraMonthly)})
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-slate-700">
                  <tr>
                    <td className="py-2.5">ค่างวดที่จ่ายต่อเดือน</td>
                    <td className="py-2.5 text-right font-semibold">
                      {fmt(res.regularMonthlyPayment)} บ.
                    </td>
                    <td className="py-2.5 text-right font-bold text-[#0F766E]">
                      {fmt(res.regularMonthlyPayment + extraMonthly)} บ.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5">ระยะเวลาผ่อนจริง</td>
                    <td className="py-2.5 text-right">
                      {formatYearsMonths(res.regularMonths)}
                    </td>
                    <td className="py-2.5 text-right font-bold text-[#0F766E]">
                      {formatYearsMonths(res.extraMonths)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5">ดอกเบี้ยรวมตลอดสัญญา</td>
                    <td className="py-2.5 text-right text-[#B45309] font-semibold">
                      {fmt(res.regularTotalInterest)} บ.
                    </td>
                    <td className="py-2.5 text-right font-bold text-[#0F766E]">
                      {fmt(res.extraTotalInterest)} บ.
                    </td>
                  </tr>
                  <tr className="bg-[#F8FAFC] font-bold text-[#1E293B]">
                    <td className="py-3 pl-2 rounded-l-lg">ยอดจ่ายรวม (ต้น+ดอก)</td>
                    <td className="py-3 text-right">
                      {fmt(res.regularTotalPaid)} บ.
                    </td>
                    <td className="py-3 pr-2 text-right text-[#0F766E] rounded-r-lg">
                      {fmt(res.extraTotalPaid)} บ.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

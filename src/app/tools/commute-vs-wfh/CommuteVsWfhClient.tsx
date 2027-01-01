"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateCommuteVsWfh } from "@/lib/workWave17Calc";

export function CommuteVsWfhClient() {
  const [officeDaysPerWeek, setOfficeDaysPerWeek] = useState(5);
  const [dailyTransitCost, setDailyTransitCost] = useState(140);
  const [dailyExtraFoodCoffee, setDailyExtraFoodCoffee] = useState(120);
  const [roundTripMinutes, setRoundTripMinutes] = useState(100);
  const [wfhDailyUtilityCost, setWfhDailyUtilityCost] = useState(50);

  const res = useMemo(
    () =>
      calculateCommuteVsWfh({
        officeDaysPerWeek,
        dailyTransitCost,
        dailyExtraFoodCoffee,
        roundTripMinutes,
        wfhDailyUtilityCost,
      }),
    [officeDaysPerWeek, dailyTransitCost, dailyExtraFoodCoffee, roundTripMinutes, wfhDailyUtilityCost]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="เทียบต้นทุนเข้าออฟฟิศ vs WFH (เงินและเวลาต่อปี)"
      description="ดูค่าใช้จ่ายแฝงจากการเดินทางเข้าออฟฟิศ และจำนวนเงินกับชั่วโมงชีวิตที่ประหยัดได้เมื่อทำงานแบบ WFH / Hybrid"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนวันเข้าออฟฟิศ/สัปดาห์</label>
              <input
                type="number"
                min={1}
                max={7}
                value={officeDaysPerWeek}
                onChange={(e) => setOfficeDaysPerWeek(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เวลาเดินทางไป-กลับ (นาที/วัน)</label>
              <input
                type="number"
                min={0}
                value={roundTripMinutes}
                onChange={(e) => setRoundTripMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่ารถ/น้ำมัน/ทางด่วน (บาท/วัน)</label>
              <input
                type="number"
                min={0}
                value={dailyTransitCost}
                onChange={(e) => setDailyTransitCost(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าอาหาร/กาแฟส่วนต่าง (บาท/วัน)</label>
              <input
                type="number"
                min={0}
                value={dailyExtraFoodCoffee}
                onChange={(e) => setDailyExtraFoodCoffee(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าไฟ/แอร์/เน็ตเพิ่มตอน WFH (บาท/วัน)</label>
            <input
              type="number"
              min={0}
              value={wfhDailyUtilityCost}
              onChange={(e) => setWfhDailyUtilityCost(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-2">
            <div className="text-xs font-bold uppercase text-[#0F766E]">ประหยัดเงินสุทธิเมื่อ WFH</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{fmt(res.annualSavings)} ฿ / ปี</div>
            <div className="text-sm text-slate-700">
              เฉลี่ยเดือนละ <strong className="text-[#0F766E]">{fmt(res.monthlySavings)} บาท</strong> • คืนเวลาชีวิต{" "}
              <strong className="text-[#B45309]">{fmt(res.annualHoursSaved)} ชั่วโมง/ปี</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ต้นทุนเข้าออฟฟิศ/เดือน</div>
              <div className="mt-1 text-xl font-bold text-[#B45309]">{fmt(res.officeMonthlyCost)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ต้นทุนไฟ/แอร์ WFH/เดือน</div>
              <div className="mt-1 text-xl font-bold text-[#0F766E]">{fmt(res.wfhMonthlyCost)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

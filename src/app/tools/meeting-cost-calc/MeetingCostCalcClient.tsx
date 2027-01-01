"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateMeetingCost } from "@/lib/workWave18Calc";

export function MeetingCostCalcClient() {
  const [attendees, setAttendees] = useState(6);
  const [avgMonthlySalary, setAvgMonthlySalary] = useState(45000);
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [meetingsPerMonth, setMeetingsPerMonth] = useState(4);

  const res = useMemo(
    () =>
      calculateMeetingCost({
        attendees,
        avgMonthlySalary,
        durationMinutes,
        meetingsPerMonth,
      }),
    [attendees, avgMonthlySalary, durationMinutes, meetingsPerMonth]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="คำนวณต้นทุนการประชุม (Meeting Cost Calculator)"
      description="คำนวณต้นทุนค่าแรงแฝงของการประชุมต่อครั้ง ต่อเดือน และต่อปี (คิดฐาน 22 วันทำงาน × 8 ชม./วัน)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนผู้เข้าประชุม (คน)</label>
              <input
                type="number"
                min={1}
                max={200}
                value={attendees}
                onChange={(e) => setAttendees(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือนเฉลี่ย (บาท/คน)</label>
              <input
                type="number"
                min={0}
                step={5000}
                value={avgMonthlySalary}
                onChange={(e) => setAvgMonthlySalary(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ระยะเวลาประชุม (นาที)</label>
              <input
                type="number"
                min={5}
                step={15}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ความถี่ (ครั้ง / เดือน)</label>
              <input
                type="number"
                min={1}
                max={60}
                value={meetingsPerMonth}
                onChange={(e) => setMeetingsPerMonth(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-6 space-y-2">
            <div className="text-xs font-bold uppercase text-[#B45309]">ต้นทุนต่อการประชุม 1 ครั้ง</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{fmt(res.costPerMeeting)} ฿</div>
            <div className="text-sm text-slate-700">
              เฉลี่ยนาทีละ <strong className="text-[#B45309]">{res.costPerMinute} บาท</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ต้นทุนรวมต่อเดือน</div>
              <div className="mt-1 text-xl font-bold text-[#1E293B]">{fmt(res.monthlyCost)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
              <div className="text-xs text-[#0F766E]">ต้นทุนรวมต่อปี</div>
              <div className="mt-1 text-xl font-extrabold text-[#0F766E]">{fmt(res.annualCost)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

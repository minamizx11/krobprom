"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateHolidayOt } from "@/lib/workWave17Calc";

export function HolidayOtCalcClient() {
  const [monthlySalary, setMonthlySalary] = useState(30000);
  const [employeeType, setEmployeeType] = useState<"monthly" | "daily">("monthly");
  const [normalOtHours, setNormalOtHours] = useState(4);
  const [holidayWorkHours, setHolidayWorkHours] = useState(8);
  const [holidayOtHours, setHolidayOtHours] = useState(2);

  const res = useMemo(
    () =>
      calculateHolidayOt({
        monthlySalary,
        employeeType,
        normalOtHours,
        holidayWorkHours,
        holidayOtHours,
      }),
    [monthlySalary, employeeType, normalOtHours, holidayWorkHours, holidayOtHours]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณค่า OT วันหยุดนักขัตฤกษ์ & วันทำงาน (1.5x / 2x / 3x)"
      description="คำนวณค่าล่วงเวลาวันปกติ (1.5 เท่า), ทำงานในวันหยุด (1 เท่าสำหรับรายเดือน / 2 เท่าสำหรับรายวัน) และ OT วันหยุด (3 เท่า) ตาม พ.ร.บ.คุ้มครองแรงงาน"
      disclaimer="คิดฐานค่าจ้างต่อชั่วโมงจาก เงินเดือน ÷ 30 วัน ÷ 8 ชั่วโมง ตามหลักเกณฑ์ พ.ร.บ.คุ้มครองแรงงาน ระเบียบเฉพาะของบางบริษัทอาจให้สูงกว่ากฎหมายกำหนด"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ฐานเงินเดือน (บาท)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ประเภทลูกจ้าง</label>
              <select
                value={employeeType}
                onChange={(e) => setEmployeeType(e.target.value as "monthly" | "daily")}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]"
              >
                <option value="monthly">รายเดือน (วันหยุดเพิ่ม 1x)</option>
                <option value="daily">รายวัน (วันหยุดได้ 2x)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">OT วันปกติ (1.5x ชม.)</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={normalOtHours}
                onChange={(e) => setNormalOtHours(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ทำวันหยุด (ชม.)</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={holidayWorkHours}
                onChange={(e) => setHolidayWorkHours(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">OT วันหยุด (3x ชม.)</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={holidayOtHours}
                onChange={(e) => setHolidayOtHours(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-2">
            <div className="text-xs font-bold uppercase text-[#0F766E]">ยอดค่า OT & ค่าทำงานวันหยุดรวม</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{fmt(res.totalPay)} ฿</div>
            <div className="text-sm text-slate-700">
              ฐานค่าจ้างปกติ: <strong>{res.hourlyRate} บาท / ชั่วโมง</strong>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">OT ปกติ (1.5x)</div>
              <div className="mt-1 text-lg font-bold text-[#1E293B]">{fmt(res.normalOtPay)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ทำวันหยุด ({employeeType === "monthly" ? "1x" : "2x"})</div>
              <div className="mt-1 text-lg font-bold text-[#1E293B]">{fmt(res.holidayWorkPay)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <div className="text-xs text-[#B45309]">OT วันหยุด (3x)</div>
              <div className="mt-1 text-lg font-extrabold text-[#B45309]">{fmt(res.holidayOtPay)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

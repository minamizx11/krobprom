"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateLeaveCarryover } from "@/lib/workWave17Calc";

export function AnnualLeaveCarryoverClient() {
  const [carriedFromLastYear, setCarriedFromLastYear] = useState(4);
  const [annualEntitlement, setAnnualEntitlement] = useState(10);
  const [usedDays, setUsedDays] = useState(5);
  const [maxCarryoverCap, setMaxCarryoverCap] = useState(6);
  const [monthlySalary, setMonthlySalary] = useState(40000);

  const res = useMemo(
    () =>
      calculateLeaveCarryover({
        carriedFromLastYear,
        annualEntitlement,
        usedDays,
        maxCarryoverCap,
        monthlySalary,
      }),
    [carriedFromLastYear, annualEntitlement, usedDays, maxCarryoverCap, monthlySalary]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณวันลาพักร้อนสะสม & มูลค่าวันลาคงเหลือ"
      description="เช็กจำนวนวันลาพักร้อนที่กำลังจะหมดอายุปลายปี (เกินเพดานทบของบริษัท) และประเมินมูลค่าวันลาเป็นเงินบาทกรณีลาออก"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ยกมาจากปีก่อน (วัน)</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={carriedFromLastYear}
                onChange={(e) => setCarriedFromLastYear(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">สิทธิ์ลาปีนี้ (วัน)</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={annualEntitlement}
                onChange={(e) => setAnnualEntitlement(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ใช้ไปแล้วปีนี้ (วัน)</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={usedDays}
                onChange={(e) => setUsedDays(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เพดานทบข้ามปีได้สูงสุด (วัน)</label>
              <input
                type="number"
                min={0}
                step={1}
                value={maxCarryoverCap}
                onChange={(e) => setMaxCarryoverCap(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือน (บาท — เพื่อประเมินมูลค่าวันลา)</label>
            <input
              type="number"
              min={0}
              step={1000}
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className={`rounded-2xl border p-6 space-y-2 ${res.expiringDays > 0 ? "border-[#FDE68A] bg-[#FFFBEB]" : "border-[#99F6E4] bg-[#F0FDFA]"}`}>
            <div className="text-xs font-bold uppercase text-[#0F766E]">วันลาพักร้อนคงเหลือทั้งหมด</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{res.remainingDays} วัน</div>
            <div className="text-sm text-slate-700">
              {res.expiringDays > 0 ? (
                <span>
                  ควรรีบใช้ก่อนสิ้นปีอย่างน้อย <strong className="text-[#B45309]">{res.expiringDays} วัน</strong> เพื่อไม่ให้หมดอายุ!
                </span>
              ) : (
                <span>สามารถทบไปปีหน้าได้ครบทั้งหมด ({res.carriedOverDays} วัน)</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ทบไปปีหน้าได้สูงสุด</div>
              <div className="mt-1 text-xl font-bold text-[#0F766E]">{res.carriedOverDays} วัน</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">มูลค่าวันลาคงเหลือ (ฐาน ÷30)</div>
              <div className="mt-1 text-xl font-bold text-[#1E293B]">
                {res.estimatedCashValue.toLocaleString("th-TH")} ฿
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

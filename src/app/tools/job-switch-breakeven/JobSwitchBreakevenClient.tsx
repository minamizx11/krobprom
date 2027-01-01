"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateJobSwitchBreakeven } from "@/lib/workWave17Calc";

export function JobSwitchBreakevenClient() {
  const [currentMonthlyNet, setCurrentMonthlyNet] = useState(40000);
  const [newMonthlyNet, setNewMonthlyNet] = useState(52000);
  const [forfeitedBonus, setForfeitedBonus] = useState(60000);
  const [unvestedPvd, setUnvestedPvd] = useState(24000);
  const [relocationOrGapCost, setRelocationOrGapCost] = useState(10000);

  const res = useMemo(
    () =>
      calculateJobSwitchBreakeven({
        currentMonthlyNet,
        newMonthlyNet,
        forfeitedBonus,
        unvestedPvd,
        relocationOrGapCost,
      }),
    [currentMonthlyNet, newMonthlyNet, forfeitedBonus, unvestedPvd, relocationOrGapCost]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="คำนวณจุดคุ้มทุนการย้ายงาน (กรณีทิ้งโบนัส / PVD ที่เดิม)"
      description="ถ้าย้ายงานก่อนโบนัสออกหรือเสียสิทธิ์ PVD ฝั่งนายจ้าง ต้องทำงานที่ใหม่กี่เดือนถึงจะคุ้มกับเงินที่เสียไป?"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือนสุทธิที่เดิม (บาท)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={currentMonthlyNet}
                onChange={(e) => setCurrentMonthlyNet(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือนสุทธิที่ใหม่ (บาท)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={newMonthlyNet}
                onChange={(e) => setNewMonthlyNet(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">โบนัสที่พลาด (บาท)</label>
              <input
                type="number"
                min={0}
                step={5000}
                value={forfeitedBonus}
                onChange={(e) => setForfeitedBonus(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#B45309]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">PVD ที่ไม่ได้รับ (บาท)</label>
              <input
                type="number"
                min={0}
                step={5000}
                value={unvestedPvd}
                onChange={(e) => setUnvestedPvd(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#B45309]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าย้าย/ว่างงาน (บาท)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={relocationOrGapCost}
                onChange={(e) => setRelocationOrGapCost(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#B45309]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className={`rounded-2xl border p-6 space-y-2 ${res.breakevenMonths !== null ? "border-[#99F6E4] bg-[#F0FDFA]" : "border-[#FDE68A] bg-[#FFFBEB]"}`}>
            <div className="text-xs font-bold uppercase text-[#0F766E]">ระยะเวลาคืนทุนจากการย้ายงาน</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">
              {res.breakevenMonths !== null ? `${res.breakevenMonths} เดือน` : "ไม่สามารถคืนทุนได้ (เงินเดือนใหม่ไม่สูงกว่าเดิม)"}
            </div>
            <div className="text-sm text-slate-700">
              ต้นทุนโอกาสที่เสียไปรวม <strong>{fmt(res.totalSwitchingLoss)} ฿</strong> • ส่วนต่างเงินเดือน{" "}
              <strong className={res.netMonthlyGain >= 0 ? "text-[#0F766E]" : "text-[#B45309]"}>
                {res.netMonthlyGain >= 0 ? `+${fmt(res.netMonthlyGain)}` : fmt(res.netMonthlyGain)} ฿/เดือน
              </strong>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
            <div className="text-xs text-slate-500">กำไร / ขาดทุนสุทธิในปีแรก (12 เดือนหลังหักต้นทุนย้ายงาน)</div>
            <div className={`mt-1 text-2xl font-extrabold ${res.firstYearNetAdvantage >= 0 ? "text-[#0F766E]" : "text-[#B45309]"}`}>
              {res.firstYearNetAdvantage >= 0 ? `+${fmt(res.firstYearNetAdvantage)}` : fmt(res.firstYearNetAdvantage)} ฿
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

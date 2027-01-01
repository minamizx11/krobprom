"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateNetBonus } from "@/lib/workWave17Calc";

export function NetBonusCalcClient() {
  const [monthlySalary, setMonthlySalary] = useState(45000);
  const [bonusMonths, setBonusMonths] = useState(2);
  const [extraDeductions, setExtraDeductions] = useState(20000);

  const res = useMemo(
    () => calculateNetBonus(monthlySalary, bonusMonths, extraDeductions),
    [monthlySalary, bonusMonths, extraDeductions]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="คำนวณโบนัสสุทธิหลังหักภาษี (Net Bonus Calculator)"
      description="คำนวณภาษีเงินได้บุคคลธรรมดาส่วนเพิ่มที่เกิดจากเงินโบนัสตามขั้นบันไดไทย เพื่อรู้ยอดโบนัสสุทธิเข้าบัญชีจริง"
      disclaimer="เป็นการประมาณการตามอัตราก้าวหน้าภาษีเงินได้บุคคลธรรมดาไทย (หักค่าใช้จ่าย 50% สูงสุด 100,000 + ลดหย่อนส่วนตัว 60,000 + ประกันสังคม) ยอดที่ HR หัก ณ ที่จ่ายในเดือนโบนัสอาจต่างกันเล็กน้อยและจะปรับคืนตอนยื่นภาษีประจำปี"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ฐานเงินเดือน (บาท/เดือน)</label>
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
              <label className="block text-xs font-semibold text-slate-600 mb-1">โบนัสกี่เดือน</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={bonusMonths}
                onChange={(e) => setBonusMonths(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ลดหย่อนอื่นๆ ต่อปี (PVD/ประกัน/ESG)</label>
              <input
                type="number"
                min={0}
                step={5000}
                value={extraDeductions}
                onChange={(e) => setExtraDeductions(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-2">
            <div className="text-xs font-bold uppercase text-[#0F766E]">โบนัสสุทธิรับจริงโดยประมาณ</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{fmt(res.netBonus)} ฿</div>
            <div className="text-sm text-slate-700">
              จากโบนัสเต็ม <strong>{fmt(res.grossBonus)} ฿</strong> • อัตราภาษีเฉลี่ยก้อนโบนัส{" "}
              <strong className="text-[#B45309]">{res.effectiveBonusTaxRate}%</strong>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ภาษีปกติทั้งปี</div>
              <div className="mt-1 text-base font-bold text-[#1E293B]">{fmt(res.taxWithoutBonus)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ภาษีทั้งปีรวมโบนัส</div>
              <div className="mt-1 text-base font-bold text-[#1E293B]">{fmt(res.taxWithBonus)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <div className="text-xs text-[#B45309]">ภาษีที่ต้องจ่ายเพิ่ม</div>
              <div className="mt-1 text-base font-extrabold text-[#B45309]">-{fmt(res.additionalTax)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

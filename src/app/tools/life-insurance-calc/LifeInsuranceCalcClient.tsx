"use client";

import React, { useMemo, useState } from "react";
import { Copy, ShieldCheck } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateInsuranceCoverage } from "@/lib/workWave20Calc";

export function LifeInsuranceCalcClient() {
  const { showToast } = useToast();
  const [monthlyFamilySupport, setMonthlyFamilySupport] = useState(25000);
  const [yearsToSupport, setYearsToSupport] = useState(10);
  const [totalDebts, setTotalDebts] = useState(1500000);
  const [educationAndFinalFund, setEducationAndFinalFund] = useState(500000);
  const [existingLiquidAssetsAndCoverage, setExistingLiquidAssetsAndCoverage] = useState(1000000);

  const res = useMemo(
    () =>
      calculateInsuranceCoverage({
        monthlyFamilySupport,
        yearsToSupport,
        totalDebts,
        educationAndFinalFund,
        existingLiquidAssetsAndCoverage,
      }),
    [monthlyFamilySupport, yearsToSupport, totalDebts, educationAndFinalFund, existingLiquidAssetsAndCoverage]
  );

  const handleCopy = async () => {
    const text = [
      "🛡️ ประเมินทุนประกันชีวิตที่เหมาะสม",
      `• ค่าดูแลครอบครัว (${yearsToSupport} ปี): ฿${(monthlyFamilySupport * 12 * yearsToSupport).toLocaleString("th-TH")}`,
      `• ปิดภาระหนี้สิน: ฿${totalDebts.toLocaleString("th-TH")}`,
      `• กองทุนการศึกษา/ฉุกเฉิน: ฿${educationAndFinalFund.toLocaleString("th-TH")}`,
      `• หักทรัพย์สิน/ประกันเดิมที่มีอยู่: -฿${existingLiquidAssetsAndCoverage.toLocaleString("th-TH")}`,
      `• ทุนประกันที่แนะนำเพิ่มเติม: ฿${res.recommendedCoverage.toLocaleString("th-TH")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลคำนวณทุนประกันชีวิตแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณทุนประกันชีวิตที่เหมาะสม (ดูแลครอบครัว & ปิดหนี้)"
      description="ประเมินวงเงินความคุ้มครองชีวิตที่พอดีกับภาระครอบครัว หนี้บ้าน/รถ และทุนการศึกษา หักลบทรัพย์สินและประกันเดิมที่มีอยู่"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ค่าใช้จ่ายดูแลครอบครัวต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyFamilySupport}
                onChange={(e) => setMonthlyFamilySupport(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                จำนวนปีที่ต้องดูแล (ปี)
              </label>
              <input
                type="number"
                min={0}
                max={40}
                value={yearsToSupport}
                onChange={(e) => setYearsToSupport(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ภาระหนี้สินคงเหลือทั้งหมด (บ้าน/รถ/สินเชื่อ)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={totalDebts}
                onChange={(e) => setTotalDebts(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ทุนการศึกษาลูก / ค่าจัดการครั้งสุดท้าย (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={educationAndFinalFund}
                onChange={(e) => setEducationAndFinalFund(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เงินออมสภาพคล่อง + ทุนประกันชีวิตเดิมที่มีอยู่แล้ว (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={existingLiquidAssetsAndCoverage}
                onChange={(e) => setExistingLiquidAssetsAndCoverage(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-sm font-bold">ทุนประกันชีวิตที่แนะนำ</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
            <p className="text-xs font-semibold text-slate-500">ความคุ้มครองที่ควรทำเพิ่ม</p>
            <p className="text-3xl font-extrabold text-[#0F766E]">
              ฿{res.recommendedCoverage.toLocaleString("th-TH")}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              ความต้องการรวมทั้งหมด: ฿{res.grossNeed.toLocaleString("th-TH")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกผลประเมินทุนประกัน
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

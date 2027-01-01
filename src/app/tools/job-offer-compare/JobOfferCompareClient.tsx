"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { compareJobOffers, type JobOfferInput } from "@/lib/workWave17Calc";

export function JobOfferCompareClient() {
  const [a, setA] = useState<JobOfferInput>({
    label: "ที่ทำงานปัจจุบัน / Offer A",
    monthlySalary: 38000,
    bonusMonths: 2,
    employerPvdPercent: 5,
    monthlyAllowance: 1000,
    monthlyCommuteCost: 3500,
  });

  const [b, setB] = useState<JobOfferInput>({
    label: "ที่ใหม่ / Offer B",
    monthlySalary: 46000,
    bonusMonths: 1,
    employerPvdPercent: 5,
    monthlyAllowance: 0,
    monthlyCommuteCost: 1500,
  });

  const res = useMemo(() => compareJobOffers(a, b), [a, b]);
  const fmt = (n: number) => n.toLocaleString("th-TH");

  const renderCard = (
    offer: JobOfferInput,
    setOffer: React.Dispatch<React.SetStateAction<JobOfferInput>>,
    accent: string
  ) => (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
      <input
        type="text"
        value={offer.label}
        onChange={(e) => setOffer((p) => ({ ...p, label: e.target.value }))}
        className={`w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold ${accent}`}
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือน (บาท)</label>
          <input
            type="number"
            min={0}
            step={1000}
            value={offer.monthlySalary}
            onChange={(e) => setOffer((p) => ({ ...p, monthlySalary: Number(e.target.value) }))}
            className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">โบนัสเฉลี่ย (เดือน)</label>
          <input
            type="number"
            min={0}
            step={0.5}
            value={offer.bonusMonths}
            onChange={(e) => setOffer((p) => ({ ...p, bonusMonths: Number(e.target.value) }))}
            className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">PVD นายจ้างสมทบ (%)</label>
          <input
            type="number"
            min={0}
            max={15}
            value={offer.employerPvdPercent}
            onChange={(e) => setOffer((p) => ({ ...p, employerPvdPercent: Number(e.target.value) }))}
            className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">เบี้ยเลี้ยง/ค่าไฟ WFH (บาท/ด.)</label>
          <input
            type="number"
            min={0}
            step={500}
            value={offer.monthlyAllowance}
            onChange={(e) => setOffer((p) => ({ ...p, monthlyAllowance: Number(e.target.value) }))}
            className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">
          ค่าเดินทาง + ค่าจอดรถต่อเดือน (หักออก)
        </label>
        <input
          type="number"
          min={0}
          step={500}
          value={offer.monthlyCommuteCost}
          onChange={(e) => setOffer((p) => ({ ...p, monthlyCommuteCost: Number(e.target.value) }))}
          className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#B45309]"
        />
      </div>
    </div>
  );

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="เปรียบเทียบ 2 Offer งาน (เงินเดือน + โบนัส + PVD + ค่าเดินทาง)"
      description="เทียบแพ็กเกจรายได้รวมสุทธิต่อปีและต่อเดือนระหว่างที่เดิมกับที่ใหม่ หรือ 2 บริษัทที่ยื่นข้อเสนอให้"
      disclaimer="เป็นการเปรียบเทียบมูลค่าตัวเงินก่อนหักภาษีเงินได้บุคคลธรรมดา ไม่รวมปัจจัยด้านสวัสดิการประกันสุขภาพ วัฒนธรรมองค์กร และโอกาสเติบโต"
    >
      <div className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-2">
          {renderCard(a, setA, "text-[#0F766E]")}
          {renderCard(b, setB, "text-[#B45309]")}
        </div>

        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-3">
          <div className="text-xs font-bold uppercase text-[#0F766E]">สรุปผลการเปรียบเทียบ</div>
          <div className="text-2xl font-extrabold text-[#1E293B]">
            {res.winner === "TIE"
              ? "ทั้ง 2 ข้อเสนอมีมูลค่าสุทธิเท่ากัน"
              : `${res.winner === "A" ? res.offerA.label : res.offerB.label} คุ้มกว่า +${fmt(res.annualDiff)} บาท/ปี (+${fmt(res.monthlyDiff)} บาท/เดือน)`}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 pt-2">
            {[res.offerA, res.offerB].map((o) => (
              <div key={o.label} className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-1 text-sm">
                <div className="font-bold text-[#0F766E]">{o.label}</div>
                <div>แพ็กเกจสุทธิต่อปี: <strong>{fmt(o.netAnnualPackage)} ฿</strong></div>
                <div>เฉลี่ยสุทธิต่อเดือน: <strong>{fmt(o.netMonthlyEquivalent)} ฿</strong></div>
                <div className="text-xs text-slate-500">
                  ฐาน {fmt(o.annualBase)} + โบนัส {fmt(o.annualBonus)} + PVD {fmt(o.annualEmployerPvd)} − เดินทาง {fmt(o.annualCommuteCost)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Calculator, RotateCcw, TrendingUp, CheckCircle2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateThaiTax } from "@/lib/thaiTaxCalc";

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function ThaiTaxClient() {
  const { showToast } = useToast();

  const [annualIncome, setAnnualIncome] = useState<string>("600000");
  const [socialSecurity, setSocialSecurity] = useState<string>("9000");
  const [lifeInsurance, setLifeInsurance] = useState<string>("20000");
  const [healthInsurance, setHealthInsurance] = useState<string>("15000");
  const [funds, setFunds] = useState<string>("30000");
  const [homeLoanInterest, setHomeLoanInterest] = useState<string>("0");
  const [familyDeduction, setFamilyDeduction] = useState<string>("0");
  const [otherDeduction, setOtherDeduction] = useState<string>("0");
  const [withheldTax, setWithheldTax] = useState<string>("10000");

  const result = useMemo(
    () =>
      calculateThaiTax({
        annualIncome: Number(annualIncome) || 0,
        socialSecurity: Number(socialSecurity) || 0,
        lifeInsurance: Number(lifeInsurance) || 0,
        healthInsurance: Number(healthInsurance) || 0,
        funds: Number(funds) || 0,
        homeLoanInterest: Number(homeLoanInterest) || 0,
        familyDeduction: Number(familyDeduction) || 0,
        otherDeduction: Number(otherDeduction) || 0,
        withheldTax: Number(withheldTax) || 0,
      }),
    [
      annualIncome,
      socialSecurity,
      lifeInsurance,
      healthInsurance,
      funds,
      homeLoanInterest,
      familyDeduction,
      otherDeduction,
      withheldTax,
    ]
  );

  const handleReset = () => {
    setAnnualIncome("600000");
    setSocialSecurity("9000");
    setLifeInsurance("0");
    setHealthInsurance("0");
    setFunds("0");
    setHomeLoanInterest("0");
    setFamilyDeduction("0");
    setOtherDeduction("0");
    setWithheldTax("0");
    showToast("รีเซ็ตข้อมูลคำนวณภาษีแล้ว", "info");
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณภาษีเงินได้บุคคลธรรมดา (ภ.ง.ด.90/91)"
      description="ประมาณการภาษีเงินได้บุคคลธรรมดาตามขั้นบันได 0%–35% หักค่าใช้จ่ายเงินเดือน 40(1) อัตโนมัติ (50% สูงสุด 100,000 บาท) พร้อมคำนวณยอดจ่ายเพิ่มหรือยอดขอคืนภาษี"
      disclaimer="เป็นการคำนวณประมาณการเบื้องต้นสำหรับเงินได้ประเภท 40(1) เท่านั้น กฎเกณฑ์และเพดานค่าลดหย่อนบางรายการ (เช่น RMF/PVD/Thai ESG) มีเงื่อนไขสัดส่วนต่อรายได้เพิ่มเติม โปรดตรวจสอบและยื่นแบบจริงผ่านระบบ My Tax Account ของกรมสรรพากร (rd.go.th)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-base font-bold text-[#1E293B]">
                  รายได้และค่าลดหย่อนทั้งปี (บาท)
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                รีเซ็ต
              </button>
            </div>

            <div>
              <label
                htmlFor="tax-income"
                className="block text-xs font-semibold text-slate-600 mb-1"
              >
                รายได้รวมทั้งปี (เงินเดือน + โบนัส)
              </label>
              <input
                id="tax-income"
                type="number"
                min={0}
                step={10000}
                value={annualIncome}
                onChange={(e) => setAnnualIncome(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                หักค่าใช้จ่าย 40(1) อัตโนมัติ: {fmt(result.expenseDeduction)} บ. + ลดหย่อนส่วนตัว 60,000 บ.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ประกันสังคมทั้งปี
                </label>
                <input
                  type="number"
                  min={0}
                  value={socialSecurity}
                  onChange={(e) => setSocialSecurity(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  กองทุน PVD / RMF / Thai ESG
                </label>
                <input
                  type="number"
                  min={0}
                  value={funds}
                  onChange={(e) => setFunds(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ประกันชีวิต (รวมสุขภาพ ≤ 1 แสน)
                </label>
                <input
                  type="number"
                  min={0}
                  value={lifeInsurance}
                  onChange={(e) => setLifeInsurance(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ประกันสุขภาพ (สูงสุด 25,000)
                </label>
                <input
                  type="number"
                  min={0}
                  value={healthInsurance}
                  onChange={(e) => setHealthInsurance(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ดอกเบี้ยบ้าน (สูงสุด 100,000)
                </label>
                <input
                  type="number"
                  min={0}
                  value={homeLoanInterest}
                  onChange={(e) => setHomeLoanInterest(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ลดหย่อนบุตร / บิดามารดา
                </label>
                <input
                  type="number"
                  min={0}
                  value={familyDeduction}
                  onChange={(e) => setFamilyDeduction(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ลดหย่อนอื่นๆ (บริจาค/e-Receipt)
                </label>
                <input
                  type="number"
                  min={0}
                  value={otherDeduction}
                  onChange={(e) => setOtherDeduction(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ภาษีหัก ณ ที่จ่ายไว้แล้วทั้งปี
                </label>
                <input
                  type="number"
                  min={0}
                  value={withheldTax}
                  onChange={(e) => setWithheldTax(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#D97706]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Summary & Bracket Table */}
        <div className="lg:col-span-7 space-y-5">
          {/* Top Outcome Banner */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 ${
              result.taxRefund > 0
                ? "border-[#99F6E4] bg-[#F0FDFA]"
                : result.taxDue > 0
                  ? "border-[#FDE68A] bg-[#FFFBEB]"
                  : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {result.taxRefund > 0
                    ? "ประมาณการภาษีที่ได้คืน"
                    : result.taxDue > 0
                      ? "ประมาณการภาษีที่ต้องชำระเพิ่ม"
                      : "สถานะภาษีสุทธิ"}
                </p>
                <p
                  className={`mt-1 text-3xl font-bold ${
                    result.taxDue > 0 ? "text-[#B45309]" : "text-[#0F766E]"
                  }`}
                >
                  {result.taxRefund > 0
                    ? `+${fmt(result.taxRefund)} บาท`
                    : result.taxDue > 0
                      ? `${fmt(result.taxDue)} บาท`
                      : "ไม่ต้องชำระเพิ่ม (0.00 บาท)"}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  ภาษีทั้งปี {fmt(result.totalTax)} บาท • หัก ณ ที่จ่ายแล้ว{" "}
                  {fmt(result.withheldTax)} บาท
                </p>
              </div>
              {result.taxDue > 0 ? (
                <TrendingUp className="h-10 w-10 text-[#D97706]" />
              ) : (
                <CheckCircle2 className="h-10 w-10 text-[#0F766E]" />
              )}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-[11px] text-slate-500">เงินได้สุทธิ</p>
              <p className="mt-1 text-base font-bold text-[#1E293B]">
                {fmt(result.netIncome)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-[11px] text-slate-500">ภาษีที่คำนวณได้</p>
              <p className="mt-1 text-base font-bold text-[#0F766E]">
                {fmt(result.totalTax)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-[11px] text-slate-500">ฐานภาษีสูงสุด</p>
              <p className="mt-1 text-base font-bold text-[#1E293B]">
                {result.marginalRate}%
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
              <p className="text-[11px] text-slate-500">อัตราภาษีแท้จริง</p>
              <p className="mt-1 text-base font-bold text-[#1E293B]">
                {result.effectiveRate.toFixed(2)}%
              </p>
            </div>
          </div>

          {/* Bracket Table */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs overflow-x-auto">
            <h3 className="text-sm font-bold text-[#1E293B] mb-3">
              รายละเอียดการคำนวณตามขั้นบันไดภาษี (0% – 35%)
            </h3>
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-slate-500">
                  <th className="py-2 font-semibold">ช่วงเงินได้สุทธิ</th>
                  <th className="py-2 text-right font-semibold">อัตรา</th>
                  <th className="py-2 text-right font-semibold">เงินได้ในขั้น</th>
                  <th className="py-2 text-right font-semibold">ภาษี (บาท)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {result.bracketBreakdown.map((b) => (
                  <tr
                    key={b.label}
                    className={
                      b.taxableInBracket > 0
                        ? "text-[#1E293B] font-medium"
                        : "text-slate-400"
                    }
                  >
                    <td className="py-2">{b.label}</td>
                    <td className="py-2 text-right">{Math.round(b.rate * 100)}%</td>
                    <td className="py-2 text-right">{fmt(b.taxableInBracket)}</td>
                    <td className="py-2 text-right font-bold">
                      {fmt(b.taxInBracket)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

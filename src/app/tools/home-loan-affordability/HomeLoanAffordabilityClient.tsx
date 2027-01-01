"use client";

import React, { useMemo, useState } from "react";
import { Copy, Home } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateHomeAffordability } from "@/lib/workWave20Calc";

export function HomeLoanAffordabilityClient() {
  const { showToast } = useToast();
  const [monthlyIncome, setMonthlyIncome] = useState(50000);
  const [existingMonthlyDebt, setExistingMonthlyDebt] = useState(6000);
  const [maxDsrPercent, setMaxDsrPercent] = useState(40);
  const [annualInterestPercent, setAnnualInterestPercent] = useState(4.5);
  const [loanYears, setLoanYears] = useState(30);
  const [downPaymentPercent, setDownPaymentPercent] = useState(10);

  const res = useMemo(
    () =>
      calculateHomeAffordability({
        monthlyIncome,
        existingMonthlyDebt,
        maxDsrPercent,
        annualInterestPercent,
        loanYears,
        downPaymentPercent,
      }),
    [monthlyIncome, existingMonthlyDebt, maxDsrPercent, annualInterestPercent, loanYears, downPaymentPercent]
  );

  const handleCopy = async () => {
    const text = [
      "🏠 ประมาณการวงเงินกู้บ้านสูงสุด (DSR)",
      `• รายได้ต่อเดือน: ฿${monthlyIncome.toLocaleString("th-TH")} | หนี้เดิม: ฿${existingMonthlyDebt.toLocaleString("th-TH")}`,
      `• ค่างวดบ้านสูงสุดที่รับไหว (DSR ${maxDsrPercent}%): ฿${res.maxMonthlyPayment.toLocaleString("th-TH")}/เดือน`,
      `• วงเงินกู้สูงสุดโดยประมาณ: ฿${res.maxLoanAmount.toLocaleString("th-TH")}`,
      `• ราคาบ้าน/คอนโดที่เหมาะสม (ดาวน์ ${downPaymentPercent}%): ฿${res.estimatedHomePrice.toLocaleString("th-TH")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลประมาณการกู้บ้านแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณวงเงินกู้บ้านสูงสุดจากเงินเดือน & ภาระหนี้ (DSR)"
      description="ประเมินค่างวดสูงสุดที่ผ่อนไหวและวงเงินกู้ซื้อบ้าน/คอนโดเบื้องต้นตามเกณฑ์ DSR ธนาคาร"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">รายได้รวมต่อเดือน (บาท)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyIncome}
                onChange={(e) => setMonthlyIncome(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ภาระผ่อนหนี้เดิมต่อเดือน (บาท)</label>
              <input
                type="number"
                min={0}
                step={500}
                value={existingMonthlyDebt}
                onChange={(e) => setExistingMonthlyDebt(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เพดาน DSR ธนาคาร ({maxDsrPercent}%)</label>
              <input
                type="range"
                min={25}
                max={60}
                step={5}
                value={maxDsrPercent}
                onChange={(e) => setMaxDsrPercent(Number(e.target.value))}
                className="w-full accent-[#0F766E]"
              />
              <p className="text-[11px] text-slate-500">แนะนำ 35–40% เพื่อไม่ให้ตึงมือ</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">อัตราดอกเบี้ยเฉลี่ย (% ต่อปี)</label>
              <input
                type="number"
                min={1}
                max={15}
                step={0.1}
                value={annualInterestPercent}
                onChange={(e) => setAnnualInterestPercent(Math.max(0.5, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ระยะเวลาผ่อน (ปี)</label>
              <input
                type="number"
                min={5}
                max={40}
                value={loanYears}
                onChange={(e) => setLoanYears(Math.max(5, Math.min(40, Number(e.target.value) || 30)))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงินดาวน์ที่เตรียมไว้ (%)</label>
              <input
                type="number"
                min={0}
                max={60}
                value={downPaymentPercent}
                onChange={(e) => setDownPaymentPercent(Math.max(0, Math.min(60, Number(e.target.value) || 0)))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            * เป็นการประมาณการเบื้องต้น วงเงินอนุมัติจริงขึ้นอยู่กับเครดิตบูโร อายุผู้กู้ อาชีพ และเกณฑ์ของแต่ละธนาคาร
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <Home className="h-5 w-5" />
            <h2 className="text-sm font-bold">ผลประเมินความสามารถในการกู้</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
            <p className="text-xs font-semibold text-slate-500">วงเงินกู้สูงสุดโดยประมาณ</p>
            <p className="text-3xl font-extrabold text-[#0F766E]">
              ฿{res.maxLoanAmount.toLocaleString("th-TH")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">ราคาบ้านที่ซื้อได้ (รวมดาวน์)</p>
              <p className="text-base font-extrabold text-[#1E293B]">
                ฿{res.estimatedHomePrice.toLocaleString("th-TH")}
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">ค่างวดบ้านสูงสุด/เดือน</p>
              <p className="text-base font-extrabold text-[#D97706]">
                ฿{res.maxMonthlyPayment.toLocaleString("th-TH")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกผลประเมินกู้บ้าน
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Car, AlertTriangle, Calculator } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateCarLoan } from "@/lib/loanCalc";

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function CarLoanClient() {
  const [carPrice, setCarPrice] = useState<string>("850000");
  const [downMode, setDownMode] = useState<"percent" | "baht">("percent");
  const [downValue, setDownValue] = useState<string>("20");
  const [flatRate, setFlatRate] = useState<string>("2.89");
  const [months, setMonths] = useState<number>(60);

  const downPaymentBaht = useMemo(() => {
    const price = Math.max(0, Number(carPrice) || 0);
    const val = Math.max(0, Number(downValue) || 0);
    if (downMode === "percent") {
      return Math.min(price, (price * val) / 100);
    }
    return Math.min(price, val);
  }, [carPrice, downMode, downValue]);

  const res = useMemo(
    () =>
      calculateCarLoan({
        carPrice: Number(carPrice) || 0,
        downPayment: downPaymentBaht,
        flatRatePerYear: Number(flatRate) || 0,
        months,
      }),
    [carPrice, downPaymentBaht, flatRate, months]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณผ่อนรถ Flat Rate vs Effective Rate"
      description="คำนวณค่างวดเช่าซื้อรถยนต์ไทยพร้อม VAT 7% และแปลงอัตราดอกเบี้ยแบบคงที่ (Flat Rate) ให้เห็นเป็นอัตราดอกเบี้ยลดต้นลดดอกที่แท้จริง (Effective Rate / IRR) ต่อปี"
      disclaimer="เป็นการคำนวณตามสูตรเช่าซื้อมาตรฐานในประเทศไทย ค่าใช้จ่ายวันรับรถจริงอาจมีค่าประกันภัย พ.ร.บ. และค่าจดทะเบียนเพิ่มเติม"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Car className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ข้อมูลรถและเงื่อนไขไฟแนนซ์
              </h2>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ราคารถยนต์ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={10000}
                value={carPrice}
                onChange={(e) => setCarPrice(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-600">
                  เงินดาวน์
                </label>
                <div className="inline-flex rounded-lg border border-[#E2E8F0] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setDownMode("percent");
                      setDownValue("20");
                    }}
                    className={`rounded-md px-2 py-0.5 font-bold cursor-pointer ${
                      downMode === "percent"
                        ? "bg-[#0F766E] text-white"
                        : "text-slate-600"
                    }`}
                  >
                    %
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDownMode("baht");
                      setDownValue(String(Math.round(downPaymentBaht)));
                    }}
                    className={`rounded-md px-2 py-0.5 font-bold cursor-pointer ${
                      downMode === "baht"
                        ? "bg-[#0F766E] text-white"
                        : "text-slate-600"
                    }`}
                  >
                    บาท
                  </button>
                </div>
              </div>
              <input
                type="number"
                min={0}
                value={downValue}
                onChange={(e) => setDownValue(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                คิดเป็นเงินดาวน์ {fmt(downPaymentBaht)} บาท • ยอดจัดไฟแนนซ์{" "}
                {fmt(res.financedAmount)} บาท
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ดอกเบี้ย Flat Rate (% ต่อปี)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={flatRate}
                  onChange={(e) => setFlatRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  จำนวนงวดผ่อน
                </label>
                <select
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                >
                  {[24, 36, 48, 60, 72, 84].map((m) => (
                    <option key={m} value={m}>
                      {m} งวด ({m / 12} ปี)
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Flat vs Effective Comparison */}
        <div className="lg:col-span-7 space-y-5">
          {/* Monthly Payment Highlight */}
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                ค่างวดต่อเดือน (รวม VAT 7% แล้ว)
              </p>
              <p className="mt-1 text-3xl font-bold text-[#115E59]">
                {fmt(res.monthlyWithVat)} บาท / เดือน
              </p>
              <p className="mt-1 text-xs text-slate-600">
                ค่างวดก่อน VAT {fmt(res.monthlyBeforeVat)} บ. + VAT 7%{" "}
                {fmt(res.monthlyVat)} บ.
              </p>
            </div>
            <Calculator className="h-10 w-10 text-[#0F766E]" />
          </div>

          {/* Flat vs Effective Card */}
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
              <div>
                <h2 className="text-base font-bold text-amber-950">
                  เทียบดอกเบี้ย Flat Rate กับดอกเบี้ยแท้จริง (Effective Rate)
                </h2>
                <p className="text-xs text-amber-950/80 mt-0.5">
                  ดอกเบี้ยเช่าซื้อรถคิดจากเงินต้นเต็มก้อนตลอดสัญญา ทำให้ต้นทุนดอกเบี้ยแท้จริงเกือบเป็น 2 เท่าของเลข Flat Rate
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white border border-[#FDE68A] p-4">
                <p className="text-xs text-slate-500">ดอกเบี้ยหน้าสัญญา (Flat)</p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {(Number(flatRate) || 0).toFixed(2)}%{" "}
                  <span className="text-xs font-normal text-slate-500">/ ปี</span>
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#FDE68A] p-4">
                <p className="text-xs text-slate-500">
                  ดอกเบี้ยแท้จริง (Effective / IRR)
                </p>
                <p className="mt-1 text-2xl font-bold text-[#D97706]">
                  {res.effectiveAnnualRate.toFixed(2)}%{" "}
                  <span className="text-xs font-normal text-slate-500">/ ปี</span>
                </p>
              </div>
            </div>
          </div>

          {/* Breakdown Summary */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-2.5 text-xs sm:text-sm">
            <div className="flex justify-between text-slate-600">
              <span>ยอดจัดไฟแนนซ์ (ราคารถ − เงินดาวน์)</span>
              <span className="font-semibold text-[#1E293B]">
                {fmt(res.financedAmount)} บาท
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>ดอกเบี้ยรวมตลอดสัญญา ({months} งวด)</span>
              <span className="font-semibold text-[#B45309]">
                {fmt(res.totalInterest)} บาท
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E2E8F0] pt-2.5 font-bold text-[#1E293B]">
              <span>ยอดผ่อนชำระรวมทั้งหมด (รวม VAT 7%)</span>
              <span className="text-[#0F766E]">
                {fmt(res.totalInstallmentsWithVat)} บาท
              </span>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

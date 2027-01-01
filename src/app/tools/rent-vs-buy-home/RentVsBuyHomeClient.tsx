"use client";

import React, { useMemo, useState } from "react";
import { Copy, Home } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateRentVsBuy } from "@/lib/workWave20Calc";

export function RentVsBuyHomeClient() {
  const { showToast } = useToast();
  const [homePrice, setHomePrice] = useState(3200000);
  const [downPayment, setDownPayment] = useState(320000);
  const [annualMortgageRate, setAnnualMortgageRate] = useState(4.5);
  const [loanYears, setLoanYears] = useState(30);
  const [monthlyMaintenanceAndTax, setMonthlyMaintenanceAndTax] = useState(2500);
  const [monthlyRent, setMonthlyRent] = useState(14000);
  const [annualRentGrowthPercent, setAnnualRentGrowthPercent] = useState(3);
  const [annualHomeAppreciationPercent, setAnnualHomeAppreciationPercent] = useState(3);
  const [horizonYears, setHorizonYears] = useState(10);

  const res = useMemo(
    () =>
      calculateRentVsBuy({
        homePrice,
        downPayment,
        annualMortgageRate,
        loanYears,
        monthlyMaintenanceAndTax,
        monthlyRent,
        annualRentGrowthPercent,
        annualHomeAppreciationPercent,
        horizonYears,
      }),
    [
      homePrice,
      downPayment,
      annualMortgageRate,
      loanYears,
      monthlyMaintenanceAndTax,
      monthlyRent,
      annualRentGrowthPercent,
      annualHomeAppreciationPercent,
      horizonYears,
    ]
  );

  const handleCopy = async () => {
    const text = [
      `🏡 เปรียบเทียบเช่า vs ซื้อบ้าน (${horizonYears} ปี)`,
      `• ยอดค่าเช่าสะสม: ฿${res.totalRentCost.toLocaleString("th-TH")}`,
      `• เงินสดจ่ายรวมฝั่งซื้อ (ดาวน์+ผ่อน+ส่วนกลาง): ฿${res.totalBuyOutflow.toLocaleString("th-TH")}`,
      `• มูลค่าบ้านคาดการณ์ปีที่ ${horizonYears}: ฿${res.projectedHomeValue.toLocaleString("th-TH")}`,
      `• ต้นทุนสุทธิฝั่งซื้อ (หักมูลค่าทรัพย์สินคงเหลือ): ฿${res.netBuyCost.toLocaleString("th-TH")}`,
      `• สรุปเบื้องต้น: ${res.verdict === "buy" ? "ซื้อคุ้มกว่าในระยะนี้" : "เช่าคุ้มกว่าในระยะนี้"}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลเทียบเช่า vs ซื้อบ้านแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="เปรียบเทียบเช่าบ้าน vs ซื้อบ้านระยะยาว"
      description="เปรียบเทียบต้นทุนสุทธิระหว่างการเช่าอยู่และการผ่อนซื้อในช่วง 5–30 ปี โดยคำนึงถึงค่าส่วนกลาง อัตราขึ้นค่าเช่า และมูลค่าทรัพย์สินในอนาคต"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาบ้าน / คอนโด (บาท)</label>
              <input
                type="number"
                min={0}
                step={100000}
                value={homePrice}
                onChange={(e) => setHomePrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงินดาวน์ (บาท)</label>
              <input
                type="number"
                min={0}
                step={50000}
                value={downPayment}
                onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ดอกเบี้ยบ้านเฉลี่ย (% ต่อปี)</label>
              <input
                type="number"
                min={0.5}
                max={15}
                step={0.1}
                value={annualMortgageRate}
                onChange={(e) => setAnnualMortgageRate(Math.max(0.5, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ระยะเวลากู้ (ปี)</label>
              <input
                type="number"
                min={5}
                max={40}
                value={loanYears}
                onChange={(e) => setLoanYears(Math.max(5, Number(e.target.value) || 30))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าส่วนกลาง & ซ่อมบำรุง/เดือน (บาท)</label>
              <input
                type="number"
                min={0}
                value={monthlyMaintenanceAndTax}
                onChange={(e) => setMonthlyMaintenanceAndTax(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าเช่าต่อเดือนปัจจุบัน (บาท)</label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าเช่าขึ้นเฉลี่ย (% ต่อปี)</label>
              <input
                type="number"
                min={0}
                max={15}
                step={0.5}
                value={annualRentGrowthPercent}
                onChange={(e) => setAnnualRentGrowthPercent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาบ้านโตเฉลี่ย (% ต่อปี)</label>
              <input
                type="number"
                min={0}
                max={15}
                step={0.5}
                value={annualHomeAppreciationPercent}
                onChange={(e) => setAnnualHomeAppreciationPercent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ระยะเวลาที่ตั้งใจอยู่อาศัย ({horizonYears} ปี)
              </label>
              <input
                type="range"
                min={3}
                max={30}
                value={horizonYears}
                onChange={(e) => setHorizonYears(Number(e.target.value))}
                className="w-full accent-[#0F766E]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <Home className="h-5 w-5" />
            <h2 className="text-sm font-bold">สรุปผลเทียบในระยะ {horizonYears} ปี</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
            <p className="text-xs font-semibold text-slate-500">แนวโน้มที่คุ้มกว่าในระยะนี้</p>
            <p className="text-xl font-extrabold text-[#0F766E]">
              {res.verdict === "buy" ? "ซื้อบ้านคุ้มกว่า (Net Cost ต่ำกว่า)" : "เช่าอยู่คุ้มกว่าในระยะสั้นนี้"}
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 text-xs space-y-2 text-slate-600">
            <div className="flex justify-between">
              <span>ค่าเช่าสะสมตลอด {horizonYears} ปี</span>
              <span className="font-bold text-[#1E293B]">฿{res.totalRentCost.toLocaleString("th-TH")}</span>
            </div>
            <div className="flex justify-between">
              <span>เงินสดจ่ายรวมฝั่งซื้อ</span>
              <span className="font-bold text-[#1E293B]">฿{res.totalBuyOutflow.toLocaleString("th-TH")}</span>
            </div>
            <div className="flex justify-between">
              <span>มูลค่าบ้านคาดการณ์ปีที่ {horizonYears}</span>
              <span className="font-bold text-[#0F766E]">฿{res.projectedHomeValue.toLocaleString("th-TH")}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 font-bold text-[#1E293B]">
              <span>ต้นทุนสุทธิฝั่งซื้อ (หักส่วนต่างทรัพย์สิน)</span>
              <span>฿{res.netBuyCost.toLocaleString("th-TH")}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกผลเทียบเช่า vs ซื้อ
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

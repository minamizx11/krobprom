"use client";

import React, { useMemo, useState } from "react";
import { Copy, Flame, Info } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateFireRetirement } from "@/lib/workWave21Calc";

export function FireRetirementCalcClient() {
  const { showToast } = useToast();
  const [currentAge, setCurrentAge] = useState(30);
  const [monthlyExpenseInRetirement, setMonthlyExpenseInRetirement] = useState(35000);
  const [safeWithdrawalRatePercent, setSafeWithdrawalRatePercent] = useState(4);
  const [currentInvestedAssets, setCurrentInvestedAssets] = useState(500000);
  const [monthlyInvestment, setMonthlyInvestment] = useState(20000);
  const [expectedAnnualReturnPercent, setExpectedAnnualReturnPercent] = useState(7);

  const result = useMemo(
    () =>
      calculateFireRetirement({
        currentAge,
        annualExpenseInRetirement: monthlyExpenseInRetirement * 12,
        safeWithdrawalRatePercent,
        currentInvestedAssets,
        monthlyInvestment,
        expectedAnnualReturnPercent,
      }),
    [
      currentAge,
      monthlyExpenseInRetirement,
      safeWithdrawalRatePercent,
      currentInvestedAssets,
      monthlyInvestment,
      expectedAnnualReturnPercent,
    ]
  );

  const handleCopy = async () => {
    const lines = [
      "🔥 แผนอิสรภาพทางการเงิน (FIRE Retirement)",
      `• เป้าหมายพอร์ต FIRE (SWR ${safeWithdrawalRatePercent}%): ฿${result.fireNumber.toLocaleString("th-TH")}`,
      `• ความคืบหน้าปัจจุบัน: ${result.progressPercent}% (พอร์ต ฿${currentInvestedAssets.toLocaleString("th-TH")})`,
      `• ระยะเวลาถึงเป้าโดยประมาณ: ${result.yearsToFire} ปี (อายุประมาณ ${result.fireAge} ปี)`,
      `• เงินลงทุนต่อเดือน: ฿${monthlyInvestment.toLocaleString("th-TH")} | ผลตอบแทนคาดหวัง: ${expectedAnnualReturnPercent}%/ปี`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกแผนเกษียณเร็ว FIRE แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณเกษียณเร็ว (FIRE Retirement & กฎ 4%)"
      description="คำนวณขนาดพอร์ตเป้าหมาย (FIRE Number) ตามกฎถอนเงินอย่างปลอดภัย 4% พร้อมคาดการณ์อายุและจำนวนปีที่จะถึงอิสรภาพทางการเงิน"
    >
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
            <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
              <Flame className="h-3.5 w-3.5 text-[#0F766E]" />
              เป้าหมายพอร์ต FIRE
            </p>
            <p className="text-2xl font-extrabold text-[#0F766E] mt-1">
              ฿{result.fireNumber.toLocaleString("th-TH")}
            </p>
            <p className="text-[11px] text-slate-500">
              รองรับค่าใช้จ่าย ฿{monthlyExpenseInRetirement.toLocaleString("th-TH")}/เดือน
            </p>
          </div>
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
            <p className="text-xs font-semibold text-slate-600">อายุที่คาดว่าจะถึงเป้า FIRE</p>
            <p className="text-2xl font-extrabold text-[#D97706] mt-1">{result.fireAge} ปี</p>
            <p className="text-[11px] text-slate-500">อีกประมาณ {result.yearsToFire} ปีจากนี้</p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <p className="text-xs font-semibold text-slate-600">ความคืบหน้าสู่เป้า</p>
            <p className="text-2xl font-extrabold text-[#1E293B] mt-1">{result.progressPercent}%</p>
            <div className="mt-2 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all"
                style={{ width: `${Math.min(100, result.progressPercent)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">อายุปัจจุบัน (ปี)</label>
              <input
                type="number"
                min={18}
                max={80}
                value={currentAge}
                onChange={(e) => setCurrentAge(Math.max(18, Number(e.target.value) || 18))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ค่าใช้จ่ายที่ต้องการหลังเกษียณ (บาท / เดือน)
              </label>
              <input
                type="number"
                min={5000}
                step={5000}
                value={monthlyExpenseInRetirement}
                onChange={(e) => setMonthlyExpenseInRetirement(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                อัตราถอนเงินต่อปี — SWR (%)
              </label>
              <input
                type="number"
                min={2}
                max={6}
                step={0.5}
                value={safeWithdrawalRatePercent}
                onChange={(e) => setSafeWithdrawalRatePercent(Math.max(1, Number(e.target.value) || 4))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เงินลงทุนที่มีอยู่แล้วตอนนี้ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={currentInvestedAssets}
                onChange={(e) => setCurrentInvestedAssets(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เงินลงทุนเพิ่มต่อเดือน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyInvestment}
                onChange={(e) => setMonthlyInvestment(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ผลตอบแทนคาดหวังเฉลี่ย (% ต่อปี)
              </label>
              <input
                type="number"
                min={0}
                max={15}
                step={0.5}
                value={expectedAnnualReturnPercent}
                onChange={(e) => setExpectedAnnualReturnPercent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-[11px] text-slate-500 flex items-center gap-1">
              <Info className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              เป็นการจำลองการทบต้นเบื้องต้น ยังไม่หักเงินเฟ้อ ภาษีเงินปันผล หรือความผันผวนของตลาดการลงทุนจริง
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกแผน FIRE
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

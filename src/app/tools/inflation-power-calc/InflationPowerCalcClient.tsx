"use client";

import React, { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateInflationImpact } from "@/lib/workWave20Calc";

export function InflationPowerCalcClient() {
  const [amountToday, setAmountToday] = useState(1000000);
  const [annualInflationPercent, setAnnualInflationPercent] = useState(3);
  const [years, setYears] = useState(15);

  const res = useMemo(
    () => calculateInflationImpact({ amountToday, annualInflationPercent, years }),
    [amountToday, annualInflationPercent, years]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณผลกระทบเงินเฟ้อ & อำนาจซื้อในอนาคต"
      description="จำลองว่าเงินก้อนวันนี้จะเหลืออำนาจซื้อจริงเท่าไรในอีก 5–30 ปีข้างหน้า และของราคาเท่านี้วันนี้จะแพงขึ้นเป็นเท่าไรในอนาคต"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนเงินวันนี้ (บาท)</label>
            <input
              type="number"
              min={0}
              step={10000}
              value={amountToday}
              onChange={(e) => setAmountToday(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              อัตราเงินเฟ้อเฉลี่ยต่อปี ({annualInflationPercent}%)
            </label>
            <input
              type="range"
              min={0.5}
              max={10}
              step={0.5}
              value={annualInflationPercent}
              onChange={(e) => setAnnualInflationPercent(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
            <p className="text-[11px] text-slate-500">ค่าเฉลี่ยระยะยาวนิยมใช้ 2.5% – 3.5% ต่อปี</p>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ระยะเวลาในอนาคต ({years} ปี)
            </label>
            <input
              type="range"
              min={1}
              max={40}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <TrendingUp className="h-5 w-5" />
            <h2 className="text-sm font-bold">ภาพจำลองอีก {years} ปีข้างหน้า (เงินเฟ้อ {annualInflationPercent}%/ปี)</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
              <p className="text-xs font-semibold text-slate-500">อำนาจซื้อจริงของเงินก้อนนี้</p>
              <p className="text-2xl font-extrabold text-[#D97706]">
                ฿{res.futurePurchasingPower.toLocaleString("th-TH")}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                มูลค่าลดลง {res.purchasingPowerLossPercent}% หากเก็บเป็นเงินสดเฉยๆ
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
              <p className="text-xs font-semibold text-slate-500">ต้องมีเงินเท่าไรถึงซื้อของเท่าวันนี้</p>
              <p className="text-2xl font-extrabold text-[#0F766E]">
                ฿{res.futureEquivalentCost.toLocaleString("th-TH")}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                มูลค่าเทียบเท่าในอีก {years} ปี
              </p>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

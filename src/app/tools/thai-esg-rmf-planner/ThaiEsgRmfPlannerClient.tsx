"use client";

import React, { useMemo, useState } from "react";
import { Copy, TrendingUp } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateThaiEsgRmfPlan } from "@/lib/workWave20Calc";

export function ThaiEsgRmfPlannerClient() {
  const { showToast } = useToast();
  const [annualTaxableIncome, setAnnualTaxableIncome] = useState(960000);
  const [existingPvdAndGpf, setExistingPvdAndGpf] = useState(48000);
  const [marginalTaxRatePercent, setMarginalTaxRatePercent] = useState(15);
  const [plannedThaiEsg, setPlannedThaiEsg] = useState(100000);
  const [plannedRmf, setPlannedRmf] = useState(100000);

  const res = useMemo(
    () =>
      calculateThaiEsgRmfPlan({
        annualTaxableIncome,
        existingPvdAndGpf,
        marginalTaxRatePercent,
        plannedThaiEsg,
        plannedRmf,
      }),
    [annualTaxableIncome, existingPvdAndGpf, marginalTaxRatePercent, plannedThaiEsg, plannedRmf]
  );

  const handleCopy = async () => {
    const text = [
      "📊 แผนซื้อกองทุนลดหย่อนภาษี Thai ESG & RMF",
      `• รายได้พึงประเมินทั้งปี: ฿${annualTaxableIncome.toLocaleString("th-TH")}`,
      `• สิทธิ Thai ESG สูงสุด: ฿${res.maxThaiEsgAllowed.toLocaleString("th-TH")} (แผนซื้อที่ใช้ได้: ฿${res.eligibleThaiEsg.toLocaleString("th-TH")})`,
      `• สิทธิ RMF สูงสุด (หลังหัก PVD/กบข.): ฿${res.maxRmfAllowed.toLocaleString("th-TH")} (แผนซื้อที่ใช้ได้: ฿${res.eligibleRmf.toLocaleString("th-TH")})`,
      `• ลดหย่อนรวม: ฿${res.totalDeduction.toLocaleString("th-TH")}`,
      `• ประหยัดภาษีโดยประมาณ (ฐาน ${marginalTaxRatePercent}%): ฿${res.estimatedTaxSaved.toLocaleString("th-TH")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกแผนลดหย่อน Thai ESG / RMF แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="วางแผนลดหย่อนภาษี Thai ESG & RMF"
      description="คำนวณสิทธิสูงสุดของกองทุน Thai ESG (สูงสุด 30% ไม่เกิน 300,000 บาท) และ RMF (30% รวมกองทุนเกษียณไม่เกิน 500,000 บาท) พร้อมยอดภาษีที่ประหยัดได้"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เงินได้พึงประเมินทั้งปี (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={10000}
                value={annualTaxableIncome}
                onChange={(e) => setAnnualTaxableIncome(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                กองทุน PVD / กบข. / บำนาญที่มีแล้ว (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={existingPvdAndGpf}
                onChange={(e) => setExistingPvdAndGpf(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                แผนซื้อ Thai ESG (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={plannedThaiEsg}
                onChange={(e) => setPlannedThaiEsg(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                สิทธิสูงสุดของคุณ: ฿{res.maxThaiEsgAllowed.toLocaleString("th-TH")}
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                แผนซื้อ RMF (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={plannedRmf}
                onChange={(e) => setPlannedRmf(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                สิทธิสูงสุดของคุณ: ฿{res.maxRmfAllowed.toLocaleString("th-TH")}
              </p>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ฐานภาษีสูงสุดของคุณ ({marginalTaxRatePercent}%)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[5, 10, 15, 20, 25, 30, 35].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setMarginalTaxRatePercent(rate)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                      marginalTaxRatePercent === rate
                        ? "bg-[#0F766E] text-white border-[#0F766E]"
                        : "bg-white text-slate-700 border-[#CBD5E1]"
                    }`}
                  >
                    {rate}%
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            * เป็นการประมาณการตามหลักเกณฑ์ลดหย่อนภาษีทั่วไป กรุณาตรวจสอบเงื่อนไขระยะเวลาถือครองและประกาศล่าสุดของกรมสรรพากรประจำปีภาษีก่อนลงทุน
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <TrendingUp className="h-5 w-5" />
            <h2 className="text-sm font-bold">สรุปสิทธิลดหย่อนและภาษีที่ประหยัดได้</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
            <p className="text-xs font-semibold text-slate-500">ประหยัดภาษีได้ประมาณ</p>
            <p className="text-3xl font-extrabold text-[#0F766E]">
              ฿{res.estimatedTaxSaved.toLocaleString("th-TH")}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              จากยอดลดหย่อนที่ใช้สิทธิ์ได้รวม ฿{res.totalDeduction.toLocaleString("th-TH")}
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 text-xs space-y-1.5 text-slate-600">
            <div className="flex justify-between">
              <span>Thai ESG ที่ใช้สิทธิ์ได้</span>
              <span className="font-bold text-[#1E293B]">฿{res.eligibleThaiEsg.toLocaleString("th-TH")}</span>
            </div>
            <div className="flex justify-between">
              <span>RMF ที่ใช้สิทธิ์ได้</span>
              <span className="font-bold text-[#1E293B]">฿{res.eligibleRmf.toLocaleString("th-TH")}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกแผนลดหย่อนภาษี
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

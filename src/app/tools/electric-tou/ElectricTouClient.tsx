"use client";

import React, { useMemo, useState } from "react";
import {
  Zap,
  Moon,
  Sun,
  TrendingDown,
  RotateCcw,
  SlidersHorizontal,
  Info,
  Layers,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  calculateElectricComparison,
  DEFAULT_FT,
  DEFAULT_NORMAL_FLAT_RATE,
  DEFAULT_SERVICE_FEE,
  DEFAULT_TOU_OFF_PEAK,
  DEFAULT_TOU_ON_PEAK,
  type NormalRateMode,
} from "@/lib/electricCalc";

function formatBaht(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function ElectricTouClient() {
  const { showToast } = useToast();

  const [monthlyUnits, setMonthlyUnits] = useState<number>(650);
  const [offPeakRatio, setOffPeakRatio] = useState<number>(65);
  const [normalMode, setNormalMode] = useState<NormalRateMode>("progressive");

  const [normalAvgRate, setNormalAvgRate] = useState<string>(
    String(DEFAULT_NORMAL_FLAT_RATE)
  );
  const [touOnPeakRate, setTouOnPeakRate] = useState<string>(
    String(DEFAULT_TOU_ON_PEAK)
  );
  const [touOffPeakRate, setTouOffPeakRate] = useState<string>(
    String(DEFAULT_TOU_OFF_PEAK)
  );
  const [ftRate, setFtRate] = useState<string>(String(DEFAULT_FT));
  const [serviceFee, setServiceFee] = useState<string>(
    String(DEFAULT_SERVICE_FEE)
  );

  const calc = useMemo(
    () =>
      calculateElectricComparison({
        monthlyUnits,
        offPeakRatio,
        normalMode,
        normalFlatRate: Number(normalAvgRate) || 0,
        touOnPeakRate: Number(touOnPeakRate) || 0,
        touOffPeakRate: Number(touOffPeakRate) || 0,
        ftRate: Number(ftRate) || 0,
        serviceFee: Number(serviceFee) || 0,
      }),
    [
      monthlyUnits,
      offPeakRatio,
      normalMode,
      normalAvgRate,
      touOnPeakRate,
      touOffPeakRate,
      ftRate,
      serviceFee,
    ]
  );

  const touWins = calc.diffMonthly > 20;
  const normalWins = calc.diffMonthly < -20;

  const handleResetDefaults = () => {
    setNormalMode("progressive");
    setNormalAvgRate(String(DEFAULT_NORMAL_FLAT_RATE));
    setTouOnPeakRate(String(DEFAULT_TOU_ON_PEAK));
    setTouOffPeakRate(String(DEFAULT_TOU_OFF_PEAK));
    setFtRate(String(DEFAULT_FT));
    setServiceFee(String(DEFAULT_SERVICE_FEE));
    showToast("รีเซ็ตอัตราค่าไฟและค่า Ft เป็นค่าตั้งต้นแล้ว", "info");
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณค่าไฟบ้าน & เปรียบเทียบมิเตอร์ TOU"
      description="จำลองค่าไฟฟ้าบ้านรายเดือนระหว่างอัตราก้าวหน้าจริง (กฟน./กฟภ. ประเภท 1.1.2) กับมิเตอร์ TOU ปรับสัดส่วน Off-Peak และค่า Ft เองได้ พร้อมรวม VAT 7% ครบถ้วน"
      disclaimer="ค่าตั้งต้นอ้างอิงโครงสร้างอัตราค่าไฟฟ้าบ้านอยู่อาศัยประเภท 1.1.2 (แรงดันต่ำกว่า 22 kV) ของ กฟน./กฟภ. คุณสามารถปรับค่า Ft และอัตราค่าไฟให้ตรงกับประกาศรอบบิลล่าสุดได้เอง"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Sliders & Editable Rates */}
        <div className="lg:col-span-5 space-y-5">
          {/* Usage Sliders */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-[#1E293B] flex items-center gap-2">
              <Zap className="h-4 w-4 text-[#0F766E]" />
              พฤติกรรมการใช้ไฟฟ้าของคุณ
            </h2>

            {/* Monthly kWh */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="tou-units"
                  className="text-xs font-semibold text-slate-600"
                >
                  ปริมาณการใช้ไฟต่อเดือน
                </label>
                <span className="rounded-lg bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-0.5 text-sm font-bold text-[#0F766E]">
                  {monthlyUnits.toLocaleString("th-TH")} หน่วย (kWh)
                </span>
              </div>
              <input
                id="tou-units"
                type="range"
                min={100}
                max={2500}
                step={25}
                value={monthlyUnits}
                onChange={(e) => setMonthlyUnits(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>100 หน่วย</span>
                <span>1,250 หน่วย</span>
                <span>2,500 หน่วย</span>
              </div>
            </div>

            {/* Off-Peak Ratio */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="tou-offpeak"
                  className="text-xs font-semibold text-slate-600"
                >
                  สัดส่วนใช้ไฟช่วง Off-Peak
                </label>
                <span className="rounded-lg bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-0.5 text-sm font-bold text-[#0F766E]">
                  {offPeakRatio}%
                </span>
              </div>
              <input
                id="tou-offpeak"
                type="range"
                min={0}
                max={100}
                step={5}
                value={offPeakRatio}
                onChange={(e) => setOffPeakRatio(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 flex items-center gap-2">
                  <Moon className="h-4 w-4 text-[#0F766E] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1E293B]">
                      Off-Peak ({offPeakRatio}%)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {Math.round(calc.offPeakUnits)} หน่วย
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 flex items-center gap-2">
                  <Sun className="h-4 w-4 text-[#D97706] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#1E293B]">
                      On-Peak ({100 - offPeakRatio}%)
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {Math.round(calc.onPeakUnits)} หน่วย
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">
                <strong>ช่วง Off-Peak:</strong> จันทร์–ศุกร์ เวลา 22.00–09.00 น. และตลอด 24 ชม. ในวันเสาร์–อาทิตย์และวันหยุดราชการ (ไม่รวมวันหยุดชดเชย)
              </p>
            </div>
          </div>

          {/* Editable Tariff Settings */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
                <h2 className="text-sm font-bold text-[#1E293B]">
                  ปรับอัตราค่าไฟและค่า Ft เองได้
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ค่าตั้งต้น
              </button>
            </div>

            {/* Normal Meter Mode Switcher */}
            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                โหมดคำนวณฝั่งมิเตอร์ปกติ
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNormalMode("progressive")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    normalMode === "progressive"
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  อัตราก้าวหน้าจริง (กฟน./กฟภ.)
                </button>
                <button
                  type="button"
                  onClick={() => setNormalMode("flat")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    normalMode === "flat"
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  กรอกอัตราเฉลี่ยเอง
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {normalMode === "flat" && (
                <div>
                  <label
                    htmlFor="rate-normal"
                    className="block text-xs font-semibold text-slate-600 mb-1"
                  >
                    ค่าไฟปกติเฉลี่ย (บาท/หน่วย)
                  </label>
                  <input
                    id="rate-normal"
                    type="number"
                    step="0.01"
                    value={normalAvgRate}
                    onChange={(e) => setNormalAvgRate(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="rate-ft"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  ค่า Ft (บาท/หน่วย, รองรับติดลบ)
                </label>
                <input
                  id="rate-ft"
                  type="number"
                  step="0.01"
                  value={ftRate}
                  onChange={(e) => setFtRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="rate-service"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  ค่าบริการรายเดือน (บาท)
                </label>
                <input
                  id="rate-service"
                  type="number"
                  step="0.5"
                  value={serviceFee}
                  onChange={(e) => setServiceFee(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="rate-onpeak"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  TOU On-Peak (บาท/หน่วย)
                </label>
                <input
                  id="rate-onpeak"
                  type="number"
                  step="0.01"
                  value={touOnPeakRate}
                  onChange={(e) => setTouOnPeakRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="rate-offpeak"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  TOU Off-Peak (บาท/หน่วย)
                </label>
                <input
                  id="rate-offpeak"
                  type="number"
                  step="0.01"
                  value={touOffPeakRate}
                  onChange={(e) => setTouOffPeakRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-medium focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Visual Comparison Chart & Breakdown */}
        <div className="lg:col-span-7 space-y-5">
          {/* Recommendation Banner */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 ${
              touWins
                ? "border-[#99F6E4] bg-[#F0FDFA]"
                : normalWins
                  ? "border-[#FDE68A] bg-[#FFFBEB]"
                  : "border-[#E2E8F0] bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <TrendingDown
                className={`h-6 w-6 shrink-0 mt-0.5 ${
                  touWins
                    ? "text-[#0F766E]"
                    : normalWins
                      ? "text-[#D97706]"
                      : "text-slate-600"
                }`}
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  สรุปคำแนะนำความคุ้มค่า
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#1E293B]">
                  {touWins
                    ? `มิเตอร์ TOU คุ้มกว่า ประหยัดประมาณ ${formatBaht(calc.diffMonthly)} บาท/เดือน`
                    : normalWins
                      ? `มิเตอร์ปกติคุ้มกว่า ประหยัดกว่า TOU ประมาณ ${formatBaht(Math.abs(calc.diffMonthly))} บาท/เดือน`
                      : "ค่าไฟทั้งสองแบบใกล้เคียงกันมาก (ต่างกันไม่ถึง 20 บาท/เดือน)"}
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {touWins
                    ? `คิดเป็นส่วนต่างประหยัดได้ราว ${formatBaht(calc.diffYearly)} บาท/ปี เหมาะมากหากคุณเปิดแอร์ตอนกลางคืน ทำงานนอกบ้านวันธรรมดา หรือชาร์จรถ EV ช่วงหลัง 22.00 น.`
                    : normalWins
                      ? `เนื่องจากคุณใช้ไฟช่วงกลางวันวันธรรมดา (On-Peak) ค่อนข้างสูง หากเปลี่ยนเป็น TOU ค่าไฟอาจแพงขึ้นราว ${formatBaht(Math.abs(calc.diffYearly))} บาท/ปี`
                      : "หากมีแผนซื้อรถไฟฟ้า EV หรือย้ายงานซักผ้า/เปิดแอร์ไปช่วง Off-Peak มากขึ้น มิเตอร์ TOU จะเริ่มคุ้มค่ากว่าอย่างชัดเจน"}
                </p>
              </div>
            </div>
          </div>

          {/* Bar Chart & Tables */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <h3 className="text-base font-bold text-[#1E293B]">
              กราฟแท่งเปรียบเทียบค่าไฟรายเดือน (รวม Ft + ค่าบริการ + VAT 7%)
            </h3>

            <div className="space-y-5">
              {/* Normal Bar */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-semibold text-[#1E293B]">
                    มิเตอร์อัตราปกติ (
                    {normalMode === "progressive" ? "ขั้นบันไดจริง" : "อัตราเฉลี่ย"})
                  </span>
                  <span className="text-lg font-bold text-slate-700">
                    {formatBaht(calc.normalTotal)} บาท
                  </span>
                </div>
                <div className="h-9 w-full overflow-hidden rounded-xl bg-slate-100 p-1">
                  <div
                    className={`h-full rounded-lg transition-all duration-300 flex items-center justify-end pr-3 text-xs font-bold text-white ${
                      normalWins ? "bg-[#0F766E]" : "bg-slate-500"
                    }`}
                    style={{ width: `${Math.max(12, calc.normalBarPct)}%` }}
                  >
                    {calc.normalBarPct}%
                  </div>
                </div>
              </div>

              {/* TOU Bar */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-semibold text-[#1E293B]">
                    มิเตอร์ TOU (Off-Peak {offPeakRatio}%)
                  </span>
                  <span
                    className={`text-lg font-bold ${
                      touWins ? "text-[#0F766E]" : "text-[#D97706]"
                    }`}
                  >
                    {formatBaht(calc.touTotal)} บาท
                  </span>
                </div>
                <div className="h-9 w-full overflow-hidden rounded-xl bg-slate-100 p-1">
                  <div
                    className={`h-full rounded-lg transition-all duration-300 flex items-center justify-end pr-3 text-xs font-bold text-white ${
                      touWins ? "bg-[#0F766E]" : "bg-[#D97706]"
                    }`}
                    style={{ width: `${Math.max(12, calc.touBarPct)}%` }}
                  >
                    {calc.touBarPct}%
                  </div>
                </div>
              </div>
            </div>

            {/* Progressive Tier Breakdown (when in progressive mode) */}
            {normalMode === "progressive" && (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B]">
                  <Layers className="h-4 w-4 text-[#0F766E]" />
                  <span>รายละเอียดการคิดค่าพลังงานแบบขั้นบันได (มิเตอร์ปกติ)</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {calc.normalTiers.map((tier) => (
                    <div
                      key={tier.id}
                      className="flex flex-wrap items-center justify-between gap-2 text-slate-600"
                    >
                      <span>
                        {tier.label} ×{" "}
                        <strong className="text-[#1E293B]">
                          {tier.units.toLocaleString("th-TH")} หน่วย
                        </strong>{" "}
                        (@ {tier.rate.toFixed(4)} บ.)
                      </span>
                      <span className="font-semibold text-[#1E293B]">
                        {formatBaht(tier.cost)} บาท
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed Breakdown Table */}
            <div className="overflow-x-auto border-t border-[#E2E8F0] pt-4">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-slate-500">
                    <th className="py-2 font-semibold">รายการ</th>
                    <th className="py-2 text-right font-semibold">อัตราปกติ</th>
                    <th className="py-2 text-right font-semibold">มิเตอร์ TOU</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-slate-700">
                  <tr>
                    <td className="py-2.5">ค่าพลังงานไฟฟ้า</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.normalEnergy)}</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.touEnergy)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">ค่า Ft ({ftRate} บ./หน่วย)</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.normalFt)}</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.touFt)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">ค่าบริการรายเดือน</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.feeNum)}</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.feeNum)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">ภาษีมูลค่าเพิ่ม (VAT 7%)</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.normalVat)}</td>
                    <td className="py-2.5 text-right">{formatBaht(calc.touVat)}</td>
                  </tr>
                  <tr className="bg-[#F8FAFC] font-bold text-[#1E293B]">
                    <td className="py-3 pl-2 rounded-l-lg">รวมสุทธิต่อเดือน (บาท)</td>
                    <td className="py-3 text-right">{formatBaht(calc.normalTotal)}</td>
                    <td className="py-3 pr-2 text-right text-[#0F766E] rounded-r-lg">
                      {formatBaht(calc.touTotal)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 text-xs text-slate-600 flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
              <span>
                จุดคุ้มทุนโดยทั่วไป: หากคุณใช้ไฟช่วง Off-Peak มากกว่าประมาณ 50–55% ของหน่วยไฟทั้งหมด
                มิเตอร์ TOU มักจะเริ่มประหยัดกว่ามิเตอร์ปกติ (ควรพิจารณาค่าใช้จ่ายในการขอเปลี่ยนมิเตอร์ของ กฟน./กฟภ. ประกอบด้วย)
              </span>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

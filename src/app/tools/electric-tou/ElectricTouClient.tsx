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
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const DEFAULT_NORMAL_RATE = 4.2218; // ค่าเฉลี่ยอัตราปกติบ้านอยู่อาศัย (ขั้นสูงกว่า 150 หน่วย)
const DEFAULT_TOU_ON_PEAK = 5.7982; // MEA/PEA บ้านอยู่อาศัย แรงดันต่ำกว่า 22 kV
const DEFAULT_TOU_OFF_PEAK = 2.6369;
const DEFAULT_FT = 0.3972;
const DEFAULT_SERVICE_FEE = 24.62;
const VAT_RATE = 0.07;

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

  const [normalAvgRate, setNormalAvgRate] = useState<string>(String(DEFAULT_NORMAL_RATE));
  const [touOnPeakRate, setTouOnPeakRate] = useState<string>(String(DEFAULT_TOU_ON_PEAK));
  const [touOffPeakRate, setTouOffPeakRate] = useState<string>(String(DEFAULT_TOU_OFF_PEAK));
  const [ftRate, setFtRate] = useState<string>(String(DEFAULT_FT));
  const [serviceFee, setServiceFee] = useState<string>(String(DEFAULT_SERVICE_FEE));

  const calc = useMemo(() => {
    const units = Math.max(0, monthlyUnits);
    const offRatio = Math.max(0, Math.min(100, offPeakRatio)) / 100;
    const onRatio = 1 - offRatio;

    const normalRateNum = Math.max(0, Number(normalAvgRate) || 0);
    const onPeakNum = Math.max(0, Number(touOnPeakRate) || 0);
    const offPeakNum = Math.max(0, Number(touOffPeakRate) || 0);
    const ftNum = Number(ftRate) || 0;
    const feeNum = Math.max(0, Number(serviceFee) || 0);

    // Normal meter calculation
    const normalEnergy = units * normalRateNum;
    const normalFt = units * ftNum;
    const normalSubtotal = normalEnergy + normalFt + feeNum;
    const normalVat = normalSubtotal * VAT_RATE;
    const normalTotal = normalSubtotal + normalVat;

    // TOU meter calculation
    const onPeakUnits = units * onRatio;
    const offPeakUnits = units * offRatio;
    const touEnergy = onPeakUnits * onPeakNum + offPeakUnits * offPeakNum;
    const touFt = units * ftNum;
    const touSubtotal = touEnergy + touFt + feeNum;
    const touVat = touSubtotal * VAT_RATE;
    const touTotal = touSubtotal + touVat;

    const diffMonthly = normalTotal - touTotal; // positive = TOU is cheaper
    const diffYearly = diffMonthly * 12;
    const maxTotal = Math.max(normalTotal, touTotal, 1);

    return {
      onPeakUnits,
      offPeakUnits,
      normalEnergy,
      normalFt,
      normalVat,
      normalTotal,
      touEnergy,
      touFt,
      touVat,
      touTotal,
      feeNum,
      diffMonthly,
      diffYearly,
      normalBarPct: Math.round((normalTotal / maxTotal) * 100),
      touBarPct: Math.round((touTotal / maxTotal) * 100),
    };
  }, [
    monthlyUnits,
    offPeakRatio,
    normalAvgRate,
    touOnPeakRate,
    touOffPeakRate,
    ftRate,
    serviceFee,
  ]);

  const touWins = calc.diffMonthly > 20;
  const normalWins = calc.diffMonthly < -20;

  const handleResetDefaults = () => {
    setNormalAvgRate(String(DEFAULT_NORMAL_RATE));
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
      description="จำลองค่าไฟฟ้าบ้านรายเดือนระหว่างอัตราปกติกับมิเตอร์ TOU (Time of Use) ปรับสัดส่วนการใช้ไฟกลางคืน/วันหยุด และปรับค่า Ft เองได้ พร้อมรวม VAT 7% ครบถ้วน"
      disclaimer="เป็นการคำนวณประมาณการจากอัตราค่าไฟฟ้าเฉลี่ยบ้านอยู่อาศัย (แรงดันต่ำกว่า 22 kV) ค่าไฟจริงอาจแตกต่างเล็กน้อยตามโครงสร้างขั้นบันไดและประกาศค่า Ft ล่าสุดของ กฟน. / กฟภ."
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

            <div className="grid gap-3 sm:grid-cols-2">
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
              <div>
                <label
                  htmlFor="rate-ft"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  ค่า Ft (บาท/หน่วย)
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
          </div>
        </div>

        {/* Right: Visual Comparison Chart & Recommendation */}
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

          {/* Bar Chart Comparison */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <h3 className="text-base font-bold text-[#1E293B]">
              กราฟแท่งเปรียบเทียบค่าไฟรายเดือน (รวม Ft + ค่าบริการ + VAT 7%)
            </h3>

            <div className="space-y-5">
              {/* Normal Bar */}
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-sm font-semibold text-[#1E293B]">
                    มิเตอร์อัตราปกติ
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

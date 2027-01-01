"use client";

import React, { useMemo, useState } from "react";
import { Car } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { compareIceHybridEv } from "@/lib/workWave20Calc";

export function IceHybridEvCompareClient() {
  const [kmPerYear, setKmPerYear] = useState(20000);
  const [years, setYears] = useState(5);
  const [fuelPricePerLiter, setFuelPricePerLiter] = useState(38);
  const [electricityPricePerKwh, setElectricityPricePerKwh] = useState(4.5);
  const [icePrice, setIcePrice] = useState(750000);
  const [hybridPrice, setHybridPrice] = useState(920000);
  const [evPrice, setEvPrice] = useState(899000);

  const rows = useMemo(
    () =>
      compareIceHybridEv({
        kmPerYear,
        years,
        fuelPricePerLiter,
        electricityPricePerKwh,
        icePrice,
        hybridPrice,
        evPrice,
      }),
    [kmPerYear, years, fuelPricePerLiter, electricityPricePerKwh, icePrice, hybridPrice, evPrice]
  );

  const cheapest = Math.min(...rows.map((r) => r.totalOwnershipCost));

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="เปรียบเทียบรถน้ำมัน (ICE) vs ไฮบริด (HEV) vs ไฟฟ้า (EV)"
      description="เทียบต้นทุนรวมตลอดอายุการใช้งาน (ราคารถ + ค่าน้ำมัน/ค่าไฟ + ค่าบำรุงรักษาประมาณการ) ตามระยะทางขับขี่จริงต่อปี"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ระยะขับต่อปี (กม.)</label>
              <input
                type="number"
                min={1000}
                step={1000}
                value={kmPerYear}
                onChange={(e) => setKmPerYear(Math.max(1000, Number(e.target.value) || 1000))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ระยะถือครอง (ปี)</label>
              <input
                type="number"
                min={1}
                max={15}
                value={years}
                onChange={(e) => setYears(Math.max(1, Math.min(15, Number(e.target.value) || 5)))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาน้ำมัน (บาท/ลิตร)</label>
              <input
                type="number"
                min={10}
                step={0.5}
                value={fuelPricePerLiter}
                onChange={(e) => setFuelPricePerLiter(Math.max(1, Number(e.target.value) || 35))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าไฟชาร์จ (บาท/หน่วย)</label>
              <input
                type="number"
                min={1}
                step={0.2}
                value={electricityPricePerKwh}
                onChange={(e) => setElectricityPricePerKwh(Math.max(1, Number(e.target.value) || 4.5))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-3 pt-1">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคารถน้ำมัน ICE (บาท)</label>
              <input
                type="number"
                min={0}
                step={10000}
                value={icePrice}
                onChange={(e) => setIcePrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคารถไฮบริด HEV (บาท)</label>
              <input
                type="number"
                min={0}
                step={10000}
                value={hybridPrice}
                onChange={(e) => setHybridPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคารถไฟฟ้า EV (บาท)</label>
              <input
                type="number"
                min={0}
                step={10000}
                value={evPrice}
                onChange={(e) => setEvPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            * ใช้สมมติฐานอัตราสิ้นเปลืองเฉลี่ยตลาดไทย: ICE 13 กม./ลิตร • HEV 22 กม./ลิตร • EV 6.5 กม./kWh (ยังไม่รวมส่วนต่างเบี้ยประกันและราคาขายต่อ)
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {rows.map((row) => {
            const isBest = row.totalOwnershipCost === cheapest;
            return (
              <div
                key={row.type}
                className={`rounded-2xl border p-5 space-y-3 ${
                  isBest ? "border-[#0F766E] bg-[#F0FDFA]" : "border-[#E2E8F0] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#1E293B] flex items-center gap-1.5">
                    <Car className="h-4 w-4 text-[#0F766E]" />
                    {row.type}
                  </h2>
                  {isBest && (
                    <span className="rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      คุ้มสุดใน {years} ปี
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-[11px] text-slate-500">ต้นทุนรวมตลอด {years} ปี</p>
                  <p className="text-2xl font-extrabold text-[#0F766E]">
                    ฿{row.totalOwnershipCost.toLocaleString("th-TH")}
                  </p>
                </div>

                <div className="text-xs space-y-1 text-slate-600 border-t border-slate-200/70 pt-2.5">
                  <div className="flex justify-between">
                    <span>ราคารถ</span>
                    <span className="font-semibold">฿{row.purchasePrice.toLocaleString("th-TH")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ค่าน้ำมัน/ค่าไฟ ({years} ปี)</span>
                    <span className="font-semibold">฿{row.energyCostTotal.toLocaleString("th-TH")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ค่าบำรุงรักษาประมาณการ</span>
                    <span className="font-semibold">฿{row.maintenanceTotal.toLocaleString("th-TH")}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Fuel, Zap, TrendingDown, Users } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateFuelVsEv } from "@/lib/autoHomeCalc";

const EV_PRICE_PRESETS = [
  { label: "ไฟบ้าน TOU (2.64 บ.)", val: "2.64" },
  { label: "ไฟบ้านปกติ (4.42 บ.)", val: "4.42" },
  { label: "ตู้ชาร์จ DC (7.50 บ.)", val: "7.50" },
];

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function FuelEvCalcClient() {
  const [distanceKm, setDistanceKm] = useState<string>("300");
  const [iceKmPerLiter, setIceKmPerLiter] = useState<string>("14");
  const [fuelPrice, setFuelPrice] = useState<string>("36.5");
  const [evKmPerKwh, setEvKmPerKwh] = useState<string>("6.5");
  const [evPrice, setEvPrice] = useState<string>("2.64");
  const [passengers, setPassengers] = useState<number>(2);
  const [tripsPerMonth, setTripsPerMonth] = useState<number>(4);

  const res = useMemo(
    () =>
      calculateFuelVsEv({
        distanceKm: Number(distanceKm) || 0,
        iceKmPerLiter: Number(iceKmPerLiter) || 1,
        fuelPricePerLiter: Number(fuelPrice) || 0,
        evKmPerKwh: Number(evKmPerKwh) || 1,
        evPricePerKwh: Number(evPrice) || 0,
        passengers,
      }),
    [distanceKm, iceKmPerLiter, fuelPrice, evKmPerKwh, evPrice, passengers]
  );

  const annualSavings = res.savingsPerTrip * tripsPerMonth * 12;

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="เทียบค่าน้ำมัน vs ชาร์จรถ EV"
      description="เปรียบเทียบค่าเดินทางต่อทริปและต้นทุนบาทต่อกิโลเมตรระหว่างรถน้ำมัน (ICE) กับรถยนต์ไฟฟ้า (EV) พร้อมพรีเซ็ตค่าไฟบ้าน TOU / ตู้ DC และหารค่าเดินทางตามจำนวนคน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-3">
              ข้อมูลระยะทางและอัตราสิ้นเปลือง
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ระยะทางต่อทริป (กม.)
                </label>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  จำนวนคนหาร ({passengers} คน)
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={passengers}
                  onChange={(e) =>
                    setPassengers(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  รถน้ำมัน (กม. / ลิตร)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={iceKmPerLiter}
                  onChange={(e) => setIceKmPerLiter(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ราคาน้ำมัน (บาท / ลิตร)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
            </div>

            <div className="space-y-2.5 border-t border-[#E2E8F0] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {EV_PRICE_PRESETS.map((p) => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setEvPrice(p.val)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                      evPrice === p.val
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    รถ EV (กม. / kWh)
                  </label>
                  <input
                    type="number"
                    min={1}
                    step={0.5}
                    value={evKmPerKwh}
                    onChange={(e) => setEvKmPerKwh(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ค่าไฟชาร์จ (บาท / หน่วย)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={0.1}
                    value={evPrice}
                    onChange={(e) => setEvPrice(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-3">
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="trips-month">ความถี่เดินทางลักษณะนี้ต่อเดือน</label>
                <span className="text-[#0F766E]">{tripsPerMonth} ทริป/เดือน</span>
              </div>
              <input
                id="trips-month"
                type="range"
                min={1}
                max={30}
                value={tripsPerMonth}
                onChange={(e) => setTripsPerMonth(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right: Comparison Results */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                ส่วนต่างประหยัดเมื่อใช้รถ EV
              </p>
              <p className="mt-1 text-3xl font-bold text-[#115E59]">
                {fmt(res.savingsPerTrip)} บาท / ทริป
              </p>
              <p className="mt-1 text-xs text-slate-600">
                หากเดินทาง {tripsPerMonth} ทริป/เดือน ประหยัดได้ประมาณ{" "}
                <strong>{fmt(annualSavings)} บาท/ปี</strong>
              </p>
            </div>
            <TrendingDown className="h-10 w-10 text-[#0F766E]" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* ICE Card */}
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-amber-950">
                  รถน้ำมัน (ICE)
                </span>
                <Fuel className="h-5 w-5 text-[#D97706]" />
              </div>
              <p className="text-2xl font-bold text-[#B45309]">
                {fmt(res.iceCost)} บาท
              </p>
              <div className="space-y-1 text-xs text-amber-950/85">
                <p>ใช้น้ำมัน {res.iceLiters.toFixed(1)} ลิตร</p>
                <p>เฉลี่ย {fmt(res.iceCostPerKm)} บาท / กม.</p>
                <p className="inline-flex items-center gap-1 font-bold">
                  <Users className="h-3.5 w-3.5" />
                  หาร {passengers} คน = {fmt(res.icePerPerson)} บ./คน
                </p>
              </div>
            </div>

            {/* EV Card */}
            <div className="rounded-2xl border border-[#99F6E4] bg-white p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#1E293B]">
                  รถไฟฟ้า (EV)
                </span>
                <Zap className="h-5 w-5 text-[#0F766E]" />
              </div>
              <p className="text-2xl font-bold text-[#0F766E]">
                {fmt(res.evCost)} บาท
              </p>
              <div className="space-y-1 text-xs text-slate-600">
                <p>ใช้พลังงาน {res.evKwh.toFixed(1)} หน่วย (kWh)</p>
                <p>เฉลี่ย {fmt(res.evCostPerKm)} บาท / กม.</p>
                <p className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                  <Users className="h-3.5 w-3.5" />
                  หาร {passengers} คน = {fmt(res.evPerPerson)} บ./คน
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

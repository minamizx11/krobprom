"use client";

import React, { useMemo, useState } from "react";
import { Car, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateMonthlyCarCost } from "@/lib/workWave20Calc";

export function MonthlyCarCostClient() {
  const { showToast } = useToast();
  const [monthlyInstallment, setMonthlyInstallment] = useState(11500);
  const [monthlyFuelOrCharge, setMonthlyFuelOrCharge] = useState(3500);
  const [annualInsuranceAndTax, setAnnualInsuranceAndTax] = useState(18000);
  const [annualMaintenanceAndTires, setAnnualMaintenanceAndTires] = useState(12000);
  const [monthlyParkingAndToll, setMonthlyParkingAndToll] = useState(2000);

  const res = useMemo(
    () =>
      calculateMonthlyCarCost({
        monthlyInstallment,
        monthlyFuelOrCharge,
        annualInsuranceAndTax,
        annualMaintenanceAndTires,
        monthlyParkingAndToll,
      }),
    [monthlyInstallment, monthlyFuelOrCharge, annualInsuranceAndTax, annualMaintenanceAndTires, monthlyParkingAndToll]
  );

  const handleCopy = async () => {
    const text = [
      "🚗 สรุปค่าใช้จ่ายการมีรถจริงต่อเดือน",
      `• ค่างวดรถ: ฿${monthlyInstallment.toLocaleString("th-TH")}/เดือน`,
      `• น้ำมัน / ชาร์จไฟ: ฿${monthlyFuelOrCharge.toLocaleString("th-TH")}/เดือน`,
      `• ทางด่วน / ที่จอดรถ / ล้างรถ: ฿${monthlyParkingAndToll.toLocaleString("th-TH")}/เดือน`,
      `• เงินกันสำรองรายเดือน (ประกัน+พรบ.+เช็กระยะ+ยาง): ฿${res.monthlyFixedReserve.toLocaleString("th-TH")}/เดือน`,
      `• รวมต้นทุนจริง: ฿${res.monthlyTotal.toLocaleString("th-TH")}/เดือน (฿${res.annualTotal.toLocaleString("th-TH")}/ปี)`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกสรุปค่าใช้จ่ายรถแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณค่าใช้จ่ายมีรถจริงต่อเดือน (Total Car Cost)"
      description="รวมค่างวด น้ำมัน/ค่าไฟ ทางด่วน และเฉลี่ยค่าประกันชั้น 1 พรบ. ภาษี เช็กระยะ และเปลี่ยนยางเป็นยอดที่ต้องกันไว้จริงต่อเดือน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่างวดผ่อนรถต่อเดือน (บาท)</label>
              <input
                type="number"
                min={0}
                step={500}
                value={monthlyInstallment}
                onChange={(e) => setMonthlyInstallment(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าน้ำมัน / ค่าชาร์จไฟต่อเดือน (บาท)</label>
              <input
                type="number"
                min={0}
                step={200}
                value={monthlyFuelOrCharge}
                onChange={(e) => setMonthlyFuelOrCharge(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าประกัน + พรบ. + ภาษีรถ (ต่อปี)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={annualInsuranceAndTax}
                onChange={(e) => setAnnualInsuranceAndTax(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าเช็กระยะ + แบต + เฉลี่ยค่ายาง (ต่อปี)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={annualMaintenanceAndTires}
                onChange={(e) => setAnnualMaintenanceAndTires(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าทางด่วน / ที่จอดรถ / ล้างรถ (ต่อเดือน)</label>
              <input
                type="number"
                min={0}
                step={200}
                value={monthlyParkingAndToll}
                onChange={(e) => setMonthlyParkingAndToll(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <Car className="h-5 w-5" />
            <h2 className="text-sm font-bold">ต้นทุนการมีรถที่แท้จริง</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
            <p className="text-xs font-semibold text-slate-500">รายจ่ายเฉลี่ยรวมต่อเดือน</p>
            <p className="text-3xl font-extrabold text-[#0F766E]">
              ฿{res.monthlyTotal.toLocaleString("th-TH")}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              รวมต่อปี: <strong>฿{res.annualTotal.toLocaleString("th-TH")}</strong>
            </p>
          </div>

          <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 text-xs space-y-1.5 text-slate-600">
            <div className="flex justify-between">
              <span>กันเงินสำรองรายเดือน (ประกัน+ซ่อมบำรุง)</span>
              <span className="font-bold text-[#D97706]">
                ฿{res.monthlyFixedReserve.toLocaleString("th-TH")}/เดือน
              </span>
            </div>
            <div className="flex justify-between">
              <span>รายจ่ายที่ควรถือเป็นเกณฑ์ (ไม่เกิน 20–25% ของรายได้)</span>
              <span className="font-bold text-[#1E293B]">
                รายได้แนะนำ ≥ ฿{Math.round(res.monthlyTotal / 0.25).toLocaleString("th-TH")}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกสรุปค่าใช้จ่ายรถ
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

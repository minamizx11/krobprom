"use client";

import React, { useMemo, useState } from "react";
import { FileBadge, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateThaiCarTax, type VehicleType } from "@/lib/autoHomeCalc";

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function CarTaxClient() {
  const [vehicleType, setVehicleType] = useState<VehicleType>("sedan");
  const [engineCc, setEngineCc] = useState<string>("1500");
  const [ageYears, setAgeYears] = useState<number>(6);

  const res = useMemo(
    () =>
      calculateThaiCarTax({
        vehicleType,
        engineCc: Number(engineCc) || 0,
        ageYears,
      }),
    [vehicleType, engineCc, ageYears]
  );

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="คำนวณภาษีรถยนต์ประจำปี & พ.ร.บ."
      description="คำนวณอัตราภาษีรถยนต์นั่งส่วนบุคคลไม่เกิน 7 คน (รย.1) ตามขนาดซีซีขั้นบันไดพร้อมส่วนลดอายุรถ 10%–50% และแจ้งเตือนการตรวจสภาพ ตรอ. อัตโนมัติ"
      disclaimer="อ้างอิงอัตราภาษีมาตรฐานกรมการขนส่งทางบกสำหรับรถ รย.1 (เก๋ง/SUV ป้ายขาวตัวอักษรดำ) และรถจักรยานยนต์ รถกระบะป้ายเขียว (รย.3) หรือรถไฟฟ้าล้วน (EV) ใช้เกณฑ์คำนวณต่างออกไป โปรดตรวจสอบยอดจริงผ่านระบบต่อภาษีออนไลน์ของกรมการขนส่งทางบก (dlt.go.th)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Form */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-5">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <FileBadge className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ข้อมูลรถของคุณ
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setVehicleType("sedan")}
                className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                  vehicleType === "sedan"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                รถยนต์นั่งไม่เกิน 7 คน (รย.1)
              </button>
              <button
                type="button"
                onClick={() => setVehicleType("motorcycle")}
                className={`rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                  vehicleType === "motorcycle"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                รถจักรยานยนต์
              </button>
            </div>

            {vehicleType === "sedan" && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ความจุกระบอกสูบ (ซีซี / cc)
                </label>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={engineCc}
                  onChange={(e) => setEngineCc(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["1200", "1500", "1800", "2000", "2400"].map((cc) => (
                    <button
                      key={cc}
                      type="button"
                      onClick={() => setEngineCc(cc)}
                      className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-[#99F6E4] cursor-pointer"
                    >
                      {cc} cc
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="car-age">อายุรถ (นับจากปีจดทะเบียน)</label>
                <span className="text-[#0F766E]">ปีที่ {ageYears}</span>
              </div>
              <input
                id="car-age"
                type="range"
                min={1}
                max={20}
                value={ageYears}
                onChange={(e) => setAgeYears(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>ปี 1</span>
                <span>ปี 6 (ลด 10%)</span>
                <span>ปี 10+ (ลด 50%)</span>
                <span>ปี 20</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-7 space-y-5">
          {/* ตรอ. Inspection Alert */}
          <div
            className={`rounded-2xl border p-4 flex items-start gap-3 ${
              res.needsInspection
                ? "border-[#FDE68A] bg-[#FFFBEB]"
                : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            {res.needsInspection ? (
              <AlertTriangle className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
            ) : (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
            )}
            <div className="text-xs">
              <p className="text-sm font-bold text-[#1E293B]">
                {res.needsInspection
                  ? "ต้องนำรถเข้าตรวจสภาพ ตรอ. ก่อนต่อภาษี!"
                  : "ยังไม่เข้าเกณฑ์ต้องตรวจสภาพ ตรอ."}
              </p>
              <p className="mt-0.5 text-slate-600">
                {vehicleType === "sedan"
                  ? "รถยนต์อายุเกิน 7 ปีขึ้นไป ต้องมีใบรับรองตรวจสภาพจากสถานตรวจสภาพรถเอกชน (ตรอ.) ก่อนชำระภาษี"
                  : "รถจักรยานยนต์อายุเกิน 5 ปีขึ้นไป ต้องตรวจสภาพ ตรอ. ก่อนต่อภาษีประจำปี"}
              </p>
            </div>
          </div>

          {/* Summary Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="rounded-xl bg-[#0F766E] p-5 text-white">
              <p className="text-xs text-[#CCFBF1]">
                ยอดรวมประมาณการ (ภาษีรถ + พ.ร.บ.)
              </p>
              <p className="mt-1 text-3xl font-bold">
                {fmt(res.totalEstimated)} บาท / ปี
              </p>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>ภาษีรถฐานปกติ</span>
                <span className="font-semibold text-[#1E293B]">
                  {fmt(res.baseTax)} บาท
                </span>
              </div>
              {res.discountPct > 0 && (
                <div className="flex justify-between text-[#0F766E]">
                  <span>ส่วนลดอายุรถ ({res.discountPct}%)</span>
                  <span className="font-bold">
                    −{fmt(res.baseTax - res.netTax)} บาท
                  </span>
                </div>
              )}
              <div className="flex justify-between font-bold text-[#1E293B]">
                <span>ภาษีรถยนต์สุทธิ</span>
                <span className="text-[#0F766E]">{fmt(res.netTax)} บาท</span>
              </div>
              <div className="flex justify-between text-slate-600 border-t border-[#E2E8F0] pt-2.5">
                <span>ค่า พ.ร.บ. ประมาณการ</span>
                <span>{fmt(res.estimatedCmiFee)} บาท</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Map, ArrowLeftRight } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { raiNganWahToSqm, sqmToRaiNganWah } from "@/lib/landDateCalc";

type ConvertMode = "to-sqm" | "to-rai";

function fmt(val: number, decimals = 2): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function ThaiLandUnitClient() {
  const [mode, setMode] = useState<ConvertMode>("to-sqm");
  const [rai, setRai] = useState<string>("1");
  const [ngan, setNgan] = useState<string>("1");
  const [sqWah, setSqWah] = useState<string>("25");
  const [sqmInput, setSqmInput] = useState<string>("2100");
  const [pricePerSqWah, setPricePerSqWah] = useState<string>("25000");

  const fromRai = useMemo(
    () => raiNganWahToSqm(Number(rai) || 0, Number(ngan) || 0, Number(sqWah) || 0),
    [rai, ngan, sqWah]
  );

  const fromSqm = useMemo(
    () => sqmToRaiNganWah(Number(sqmInput) || 0),
    [sqmInput]
  );

  const totalSqWah = mode === "to-sqm" ? fromRai.totalSqWah : fromSqm.totalSqWah;
  const totalSqm = mode === "to-sqm" ? fromRai.sqm : Number(sqmInput) || 0;
  const acres = mode === "to-sqm" ? fromRai.acres : fromSqm.acres;
  const hectares = mode === "to-sqm" ? fromRai.hectares : fromSqm.hectares;

  const estimatedPrice = totalSqWah * Math.max(0, Number(pricePerSqWah) || 0);
  const transferFee2Pct = estimatedPrice * 0.02;

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="แปลงหน่วยที่ดินไทย (ไร่ – งาน – ตารางวา)"
      description="แปลงหน่วยที่ดินมาตรฐานไทย (1 ไร่ = 4 งาน = 400 ตร.วา = 1,600 ตร.ม.) ได้ทั้งสองทิศทาง พร้อมเทียบเอเคอร์ เฮกตาร์ และประเมินมูลค่าที่ดิน + ค่าธรรมเนียมโอน 2%"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-2 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setMode("to-sqm")}
              className={`rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer ${
                mode === "to-sqm" ? "bg-[#0F766E] text-white" : "text-slate-600"
              }`}
            >
              ไร่-งาน-ตร.วา → ตร.ม.
            </button>
            <button
              type="button"
              onClick={() => setMode("to-rai")}
              className={`inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer ${
                mode === "to-rai" ? "bg-[#0F766E] text-white" : "text-slate-600"
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              ตร.ม. → ไร่-งาน-ตร.วา
            </button>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <Map className="h-4 w-4 text-[#0F766E]" />
              <span>กรอกขนาดพื้นที่</span>
            </div>

            {mode === "to-sqm" ? (
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ไร่
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={rai}
                    onChange={(e) => setRai(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    งาน
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={ngan}
                    onChange={(e) => setNgan(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ตารางวา
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={0.5}
                    value={sqWah}
                    onChange={(e) => setSqWah(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  พื้นที่ (ตารางเมตร / ตร.ม.)
                </label>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={sqmInput}
                  onChange={(e) => setSqmInput(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#0F766E]"
                />
              </div>
            )}

            <div className="border-t border-[#E2E8F0] pt-4">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ราคาประเมิน / ราคาซื้อขายต่อตารางวา (บาท/ตร.วา)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={pricePerSqWah}
                onChange={(e) => setPricePerSqWah(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 space-y-4">
            <div className="rounded-xl bg-[#0F766E] p-5 text-white">
              <p className="text-xs text-[#CCFBF1]">ผลลัพธ์การแปลงหน่วย</p>
              <p className="mt-1 text-2xl sm:text-3xl font-bold">
                {mode === "to-sqm"
                  ? `${fmt(totalSqm, 2)} ตร.ม.`
                  : `${fromSqm.rai} ไร่ ${fromSqm.ngan} งาน ${fromSqm.sqWah} ตร.วา`}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-white border border-[#99F6E4] p-3">
                <p className="text-[11px] text-slate-500">ตารางวารวม</p>
                <p className="mt-0.5 text-sm font-bold text-[#1E293B]">
                  {fmt(totalSqWah, 2)}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#99F6E4] p-3">
                <p className="text-[11px] text-slate-500">เอเคอร์ (Acres)</p>
                <p className="mt-0.5 text-sm font-bold text-[#1E293B]">
                  {fmt(acres, 4)}
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#99F6E4] p-3">
                <p className="text-[11px] text-slate-500">เฮกตาร์ (Ha)</p>
                <p className="mt-0.5 text-sm font-bold text-[#1E293B]">
                  {fmt(hectares, 4)}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>มูลค่าที่ดินรวมโดยประมาณ</span>
                <span className="font-bold text-[#0F766E]">
                  {fmt(estimatedPrice, 0)} บาท
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ประมาณการค่าธรรมเนียมโอน (2%)</span>
                <span className="font-bold text-[#B45309]">
                  {fmt(transferFee2Pct, 0)} บาท
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

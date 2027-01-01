"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { convertSciUnit, type SciCategory } from "@/lib/studentWave13Calc";

const UNIT_OPTIONS: Record<SciCategory, { label: string; units: string[] }> = {
  temperature: { label: "อุณหภูมิ", units: ["C", "F", "K"] },
  pressure: { label: "ความดัน", units: ["Pa", "kPa", "bar", "atm", "psi"] },
  energy: { label: "พลังงาน", units: ["J", "kJ", "cal", "kcal", "Wh", "kWh"] },
  speed: { label: "ความเร็ว", units: ["m/s", "km/h", "mph", "knot"] },
};

export function SciUnitConverterClient() {
  const [category, setCategory] = useState<SciCategory>("temperature");
  const [value, setValue] = useState(25);
  const [fromUnit, setFromUnit] = useState("C");
  const [toUnit, setToUnit] = useState("K");

  const handleCategoryChange = (next: SciCategory) => {
    setCategory(next);
    setFromUnit(UNIT_OPTIONS[next].units[0]);
    setToUnit(UNIT_OPTIONS[next].units[1]);
  };

  const result = useMemo(
    () => convertSciUnit(category, value, fromUnit, toUnit),
    [category, value, fromUnit, toUnit]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แปลงหน่วยวิทยาศาสตร์ & วิศวกรรม"
      description="แปลงหน่วยอุณหภูมิ ความดัน พลังงาน และความเร็ว ตามมาตรฐานสากล SI สำหรับทำแล็บและการเรียนสายวิทย์-วิศวะ"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(UNIT_OPTIONS) as SciCategory[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleCategoryChange(key)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
                category === key
                  ? "bg-[#0F766E] text-white"
                  : "border border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4]"
              }`}
            >
              {UNIT_OPTIONS[key].label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs grid gap-4 md:grid-cols-12 items-end">
          <div className="md:col-span-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าที่ต้องการแปลง</label>
            <input type="number" step="any" value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">จากหน่วย</label>
            <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-bold text-[#1E293B]">
              {UNIT_OPTIONS[category].units.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setFromUnit(toUnit);
                setToUnit(fromUnit);
              }}
              aria-label="สลับหน่วย"
              className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-2.5 text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <ArrowLeftRight className="h-5 w-5" />
            </button>
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">เป็นหน่วย</label>
            <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-bold text-[#1E293B]">
              {UNIT_OPTIONS[category].units.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
          <div className="text-xs font-bold text-[#0F766E]">ผลลัพธ์การแปลงหน่วย</div>
          <div className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#115E59]">
            {value} {fromUnit} = {result} {toUnit}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

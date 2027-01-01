"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { solveOhmsLaw } from "@/lib/studentWave13Calc";

export function OhmsLawClient() {
  const [voltage, setVoltage] = useState("12");
  const [current, setCurrent] = useState("");
  const [resistance, setResistance] = useState("4");
  const [power, setPower] = useState("");

  const res = useMemo(() => {
    const parse = (s: string) => (s.trim() === "" ? null : Number(s));
    return solveOhmsLaw({
      voltage: parse(voltage),
      current: parse(current),
      resistance: parse(resistance),
      power: parse(power),
    });
  }, [voltage, current, resistance, power]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณกฎโอห์ม & กำลังไฟฟ้า (V, I, R, P)"
      description="กรอกค่าที่ทราบเพียง 2 ช่อง (เว้นว่างอีก 2 ช่อง) ระบบจะคำนวณหาแรงดันไฟฟ้า (V), กระแสไฟฟ้า (I), ความต้านทาน (R) และกำลังไฟฟ้า (P) ให้อัตโนมัติ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-[#1E293B]">กรอกค่าที่ทราบ 2 ช่อง</span>
            <button
              type="button"
              onClick={() => {
                setVoltage("");
                setCurrent("");
                setResistance("");
                setPower("");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              ล้างค่า
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">แรงดัน V (Volt)</label>
              <input type="number" min="0" step="any" value={voltage} onChange={(e) => setVoltage(e.target.value)} placeholder="เว้นว่างเพื่อคำนวณ" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">กระแส I (Ampere)</label>
              <input type="number" min="0" step="any" value={current} onChange={(e) => setCurrent(e.target.value)} placeholder="เว้นว่างเพื่อคำนวณ" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ความต้านทาน R (Ohm Ω)</label>
              <input type="number" min="0" step="any" value={resistance} onChange={(e) => setResistance(e.target.value)} placeholder="เว้นว่างเพื่อคำนวณ" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">กำลังไฟฟ้า P (Watt)</label>
              <input type="number" min="0" step="any" value={power} onChange={(e) => setPower(e.target.value)} placeholder="เว้นว่างเพื่อคำนวณ" className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          {res.valid ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
                <div className="text-xs font-semibold text-[#0F766E]">แรงดัน (V)</div>
                <div className="mt-1 text-2xl font-extrabold text-[#115E59]">{res.voltage} V</div>
              </div>
              <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
                <div className="text-xs font-semibold text-[#0F766E]">กระแส (I)</div>
                <div className="mt-1 text-2xl font-extrabold text-[#115E59]">{res.current} A</div>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="text-xs font-semibold text-slate-500">ความต้านทาน (R)</div>
                <div className="mt-1 text-2xl font-extrabold text-[#1E293B]">{res.resistance} Ω</div>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="text-xs font-semibold text-slate-500">กำลังไฟฟ้า (P)</div>
                <div className="mt-1 text-2xl font-extrabold text-[#D97706]">{res.power} W</div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-6 text-sm font-semibold text-[#B45309]">
              {res.error}
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateMolarMass } from "@/lib/studentWave13Calc";

const PRESETS = ["H2O", "NaCl", "C6H12O6", "H2SO4", "Ca(OH)2", "CO2", "NH3"];

export function MolarMassClient() {
  const [formula, setFormula] = useState("C6H12O6");
  const res = useMemo(() => calculateMolarMass(formula), [formula]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณมวลโมเลกุลเคมี (Molar Mass)"
      description="พิมพ์สูตรเคมี (รองรับตัวพิมพ์ใหญ่-เล็กและวงเล็บ เช่น H2O, C6H12O6, Ca(OH)2) เพื่อหามวลโมเลกุลและร้อยละโดยมวลของแต่ละธาตุ"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">สูตรเคมี</label>
            <input
              type="text"
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
              placeholder="เช่น H2O, NaCl, Ca(OH)2"
              className="w-full max-w-md rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 font-mono text-lg font-bold text-[#1E293B]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setFormula(p)}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-bold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {res.valid ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
              <div className="text-xs font-bold text-[#0F766E]">มวลโมเลกุลรวม (Molar Mass)</div>
              <div className="mt-1 text-4xl font-extrabold text-[#115E59]">
                {res.molarMass} <span className="text-lg font-semibold">g/mol</span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-slate-600">
                  <tr>
                    <th className="px-4 py-3">ธาตุ</th>
                    <th className="px-4 py-3">จำนวนอะตอม</th>
                    <th className="px-4 py-3">มวลอะตอม</th>
                    <th className="px-4 py-3">มวลย่อย (g/mol)</th>
                    <th className="px-4 py-3">% โดยมวล</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {res.breakdown.map((row) => (
                    <tr key={row.element}>
                      <td className="px-4 py-3 font-mono font-bold text-[#0F766E]">{row.element}</td>
                      <td className="px-4 py-3">{row.count}</td>
                      <td className="px-4 py-3">{row.atomicMass}</td>
                      <td className="px-4 py-3 font-semibold">{row.subtotal}</td>
                      <td className="px-4 py-3 font-bold text-[#1E293B]">{row.percent}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm font-semibold text-rose-700">
            {res.error}
          </div>
        )}
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateZScore } from "@/lib/studentWave13Calc";

export function ZScoreCalcClient() {
  const [value, setValue] = useState(82);
  const [mean, setMean] = useState(70);
  const [sd, setSd] = useState(8);

  const res = useMemo(() => calculateZScore(value, mean, sd), [value, mean, sd]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณ Z-Score & เปอร์เซ็นไทล์ (Normal Distribution)"
      description="แปลงคะแนนดิบ (X) เป็นค่ามาตรฐาน Z-Score พร้อมคำนวณตำแหน่งเปอร์เซ็นไทล์ภายใต้การแจกแจงปกติ (Normal Curve)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">คะแนนดิบ (X)</label>
            <input type="number" step="0.1" value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าเฉลี่ยของกลุ่ม (Mean / μ)</label>
            <input type="number" step="0.1" value={mean} onChange={(e) => setMean(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ส่วนเบี่ยงเบนมาตรฐาน (SD / σ)</label>
            <input type="number" min="0.01" step="0.1" value={sd} onChange={(e) => setSd(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
            <div className="text-xs font-bold uppercase text-[#0F766E]">ค่ามาตรฐาน Z-Score</div>
            {res.valid ? (
              <>
                <div className="mt-2 text-4xl font-extrabold text-[#115E59]">
                  {res.zScore >= 0 ? `+${res.zScore}` : res.zScore}
                </div>
                <div className="mt-2 text-sm font-semibold text-[#0F766E]">{res.interpretation}</div>
              </>
            ) : (
              <p className="mt-2 text-sm font-semibold text-rose-700">{res.interpretation}</p>
            )}
          </div>
          {res.valid && (
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="text-xs text-slate-500">ตำแหน่งเปอร์เซ็นไทล์</div>
                <div className="mt-1 text-2xl font-extrabold text-[#0F766E]">P{res.percentile}</div>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                <div className="text-xs text-slate-500">อยู่กลุ่มบน (Top)</div>
                <div className="mt-1 text-2xl font-extrabold text-[#1E293B]">{res.topPercent}%</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

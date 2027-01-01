"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { solveQuadratic } from "@/lib/studentWave13Calc";

export function QuadraticSolverClient() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);

  const res = useMemo(() => solveQuadratic(a, b, c), [a, b, c]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แก้สมการกำลังสอง (ax² + bx + c = 0)"
      description="กรอกค่าสัมประสิทธิ์ a, b, c เพื่อหาค่ารากสมการ x (รองรับทั้งจำนวนจริงและจำนวนเชิงซ้อน) พร้อมค่า Discriminant และจุดยอดพาราโบลา"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">สัมประสิทธิ์ a (หน้า x²)</label>
            <input type="number" step="0.5" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">สัมประสิทธิ์ b (หน้า x)</label>
            <input type="number" step="0.5" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าคงที่ c</label>
            <input type="number" step="0.5" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]" />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
            <div className="text-xs font-bold text-[#0F766E]">คำตอบของสมการ (Roots)</div>
            {res.valid ? (
              <div className="mt-3 space-y-2">
                {res.rootsText.map((root, idx) => (
                  <div key={idx} className="text-2xl font-extrabold text-[#115E59]">
                    x{res.rootsText.length > 1 ? idx + 1 : ""} = {root}
                  </div>
                ))}
                <p className="text-xs font-semibold text-[#0F766E] pt-1">
                  {res.rootType === "two_real"
                    ? "มีคำตอบเป็นจำนวนจริง 2 ค่า (Δ > 0)"
                    : res.rootType === "one_real"
                      ? "มีคำตอบเป็นจำนวนจริง 1 ค่าซ้ำ (Δ = 0)"
                      : "มีคำตอบเป็นจำนวนเชิงซ้อน 2 ค่า (Δ < 0)"}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-sm font-semibold text-rose-700">{res.error}</p>
            )}
          </div>

          {res.valid && (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Discriminant (b² - 4ac)</span>
                <span className="font-bold text-[#1E293B]">{res.discriminant}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">จุดยอดพาราโบลา (h, k)</span>
                <span className="font-bold text-[#0F766E]">({res.vertexX}, {res.vertexY})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">ลักษณะกราฟ</span>
                <span className="font-bold text-[#1E293B]">
                  {res.opensUp ? "พาราโบลาหงาย (จุดต่ำสุด)" : "พาราโบลาคว่ำ (จุดสูงสุด)"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

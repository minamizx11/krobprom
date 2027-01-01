"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateTargetGpax } from "@/lib/studentWave12Calc";

const PRESETS = [
  { label: "พ้นโปร (2.00)", value: 2.0 },
  { label: "เกียรตินิยมอันดับ 2 (3.25)", value: 3.25 },
  { label: "เกียรตินิยมอันดับ 1 (3.50)", value: 3.5 },
  { label: "เกียรตินิยม 3.60", value: 3.6 },
];

export function GpaTargetClient() {
  const [currentGpax, setCurrentGpax] = useState(3.12);
  const [completedCredits, setCompletedCredits] = useState(72);
  const [upcomingCredits, setUpcomingCredits] = useState(18);
  const [targetGpax, setTargetGpax] = useState(3.25);

  const result = useMemo(
    () =>
      calculateTargetGpax(
        currentGpax,
        completedCredits,
        upcomingCredits,
        targetGpax
      ),
    [currentGpax, completedCredits, upcomingCredits, targetGpax]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="วางแผนเกรดเฉลี่ยสะสมเป้าหมาย (Target GPAX)"
      description="คำนวณเกรดเฉลี่ยประจำเทอม (GPA) ที่ต้องทำเพื่อให้เกรดเฉลี่ยสะสม (GPAX) แตะเป้าหมาย เช่น เกียรตินิยม 3.25 / 3.50 หรือพ้นสภาพวิทยาทัณฑ์ 2.00"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                GPAX ปัจจุบัน (0.00 – 4.00)
              </label>
              <input
                type="number"
                min={0}
                max={4}
                step={0.01}
                value={currentGpax}
                onChange={(e) => setCurrentGpax(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                หน่วยกิตสะสมที่เรียนแล้ว
              </label>
              <input
                type="number"
                min={0}
                max={300}
                value={completedCredits}
                onChange={(e) => setCompletedCredits(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                หน่วยกิตที่ลงทะเบียนเทอมนี้
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={upcomingCredits}
                onChange={(e) => setUpcomingCredits(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                GPAX เป้าหมายที่ต้องการ
              </label>
              <input
                type="number"
                min={0}
                max={4}
                step={0.01}
                value={targetGpax}
                onChange={(e) => setTargetGpax(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
              />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-slate-500 mb-2">
              เลือกเป้าหมายยอดนิยม
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setTargetGpax(p.value)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    Math.abs(targetGpax - p.value) < 0.001
                      ? "bg-[#0F766E] text-white"
                      : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-[#99F6E4]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div
            className={`rounded-2xl border p-6 ${
              result.status === "impossible"
                ? "border-rose-200 bg-rose-50"
                : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              เกรดเทอมนี้ที่ต้องทำให้ได้
            </div>
            {result.status === "impossible" ? (
              <>
                <div className="mt-2 text-3xl font-extrabold text-rose-700">
                  เกิน 4.00 ({result.requiredTermGpa.toFixed(2)})
                </div>
                <p className="mt-2 text-xs leading-relaxed text-rose-700">
                  ไม่สามารถแตะเป้า {targetGpax.toFixed(2)} ได้ภายในเทอมเดียว หากทำได้เต็ม 4.00 ทุกวิชา GPAX จะขึ้นไปสูงสุดที่{" "}
                  <strong>{result.maxPossibleGpax.toFixed(2)}</strong>
                </p>
              </>
            ) : result.status === "already_met" ? (
              <>
                <div className="mt-2 text-3xl font-extrabold text-emerald-700">
                  ผ่านเป้าแล้ว!
                </div>
                <p className="mt-2 text-xs text-emerald-800">
                  GPAX ปัจจุบันของคุณอยู่ในเกณฑ์ที่สูงกว่าเป้าหมายแล้ว
                </p>
              </>
            ) : (
              <>
                <div className="mt-2 text-4xl font-extrabold text-[#115E59]">
                  {result.requiredTermGpa.toFixed(2)}
                </div>
                <p className="mt-2 text-xs text-[#0F766E]">
                  ทำเกรดเฉลี่ยเทอมนี้อย่างน้อย {result.requiredTermGpa.toFixed(2)} จาก {upcomingCredits} หน่วยกิต เพื่อให้ GPAX รวมเป็น {targetGpax.toFixed(2)}
                </p>
              </>
            )}
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">หน่วยกิตรวมหลังจบเทอมนี้</span>
              <span className="font-bold text-[#1E293B]">
                {result.totalCreditsAfter} หน่วยกิต
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">GPAX สูงสุดที่เป็นไปได้ (ถ้าได้ 4.00)</span>
              <span className="font-bold text-[#0F766E]">
                {result.maxPossibleGpax.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">GPAX ต่ำสุด (กรณีได้ 0.00)</span>
              <span className="font-bold text-slate-600">
                {result.minPossibleGpax.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

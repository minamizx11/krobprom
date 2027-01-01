"use client";

import React, { useMemo, useState } from "react";
import { Coffee, Droplets, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateWaterAndCaffeine } from "@/lib/workWave21Calc";

const DRINKS = [
  { label: "อเมริกาโน่เย็น (1 ช็อต)", mg: 75 },
  { label: "อเมริกาโน่เย็น (2 ช็อต)", mg: 150 },
  { label: "ลาเต้ / คาปูชิโน่", mg: 80 },
  { label: "ชาไทยเย็น", mg: 65 },
  { label: "มัทฉะ / ชาเขียว", mg: 60 },
  { label: "เครื่องดื่มชูกำลัง", mg: 50 },
];

export function WaterCaffeineTrackerClient() {
  const [weightKg, setWeightKg] = useState(65);
  const [exerciseMinutes, setExerciseMinutes] = useState(30);
  const [caffeineMg, setCaffeineMg] = useState(150);

  const res = useMemo(
    () =>
      calculateWaterAndCaffeine({
        weightKg,
        exerciseMinutes,
        caffeineMgConsumed: caffeineMg,
      }),
    [weightKg, exerciseMinutes, caffeineMg]
  );

  const caffeinePct = Math.min(100, Math.round((caffeineMg / res.caffeineLimitMg) * 100));

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณปริมาณน้ำดื่มที่ควรดื่ม & ขีดจำกัดคาเฟอีนต่อวัน"
      description="คำนวณปริมาณน้ำดื่มที่เหมาะสมจากน้ำหนักตัวและเวลาออกกำลังกาย พร้อมกดบวกปริมาณคาเฟอีนจากเครื่องดื่มยอดนิยมไม่ให้เกิน 400 มก./วัน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-[#0F766E] flex items-center gap-1.5">
            <Droplets className="h-4 w-4" />
            คำนวณน้ำดื่มที่ควรได้รับต่อวัน
          </h2>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">น้ำหนักตัว (กก.)</label>
              <input
                type="number"
                min={30}
                max={200}
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(30, Number(e.target.value) || 60))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ออกกำลังกายวันนี้ (นาที)</label>
              <input
                type="number"
                min={0}
                max={240}
                step={15}
                value={exerciseMinutes}
                onChange={(e) => setExerciseMinutes(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#F0FDFA] border border-[#99F6E4] p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-600">ปริมาณน้ำที่แนะนำต่อวัน</p>
              <p className="text-3xl font-extrabold text-[#0F766E]">
                {(res.recommendedWaterMl / 1000).toFixed(2)} ลิตร
              </p>
              <p className="text-xs text-slate-500">
                ({res.recommendedWaterMl.toLocaleString("th-TH")} มล. ≈ {res.recommendedGlasses} แก้ว ขนาด 250 มล.)
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#B45309] flex items-center gap-1.5">
              <Coffee className="h-4 w-4" />
              เช็กปริมาณคาเฟอีนวันนี้ (เกณฑ์ผู้ใหญ่ ≤ 400 มก.)
            </h2>
            <button
              type="button"
              onClick={() => setCaffeineMg(0)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              รีเซ็ต
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {DRINKS.map((d) => (
              <button
                key={d.label}
                type="button"
                onClick={() => setCaffeineMg((c) => c + d.mg)}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#D97706] cursor-pointer"
              >
                + {d.label} ({d.mg} มก.)
              </button>
            ))}
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 ${
              res.caffeineStatus === "over-limit"
                ? "border-rose-200 bg-rose-50"
                : res.caffeineStatus === "near-limit"
                ? "border-[#FDE68A] bg-[#FFFBEB]"
                : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-[#1E293B]">{caffeineMg} มก.</span>
              <span className="text-xs font-bold text-slate-600">/ {res.caffeineLimitMg} มก.</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  res.caffeineStatus === "over-limit"
                    ? "bg-rose-600"
                    : res.caffeineStatus === "near-limit"
                    ? "bg-[#D97706]"
                    : "bg-[#0F766E]"
                }`}
                style={{ width: `${caffeinePct}%` }}
              />
            </div>
            <p className="text-xs font-semibold text-slate-700">
              {res.caffeineStatus === "over-limit"
                ? "เกินเกณฑ์แนะนำ 400 มก./วันแล้ว ควรพักเครื่องดื่มคาเฟอีนและดื่มน้ำเปล่าเพิ่ม"
                : res.caffeineStatus === "near-limit"
                ? `ใกล้ถึงขีดจำกัดแล้ว (เหลือโควตาอีก ${res.caffeineRemainingMg} มก.)`
                : `อยู่ในเกณฑ์ปลอดภัย (เหลือโควตาอีก ${res.caffeineRemainingMg} มก.)`}
            </p>
          </div>
          <p className="text-[11px] text-slate-500">
            * เกณฑ์ 400 มก./วัน สำหรับผู้ใหญ่ทั่วไป (สตรีมีครรภ์หรือผู้มีโรคประจำตัวควรจำกัดต่ำกว่านี้ตามคำแนะนำแพทย์)
          </p>
        </div>
      </div>
    </ToolShell>
  );
}

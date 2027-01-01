"use client";

import React, { useMemo, useState } from "react";
import { HeartPulse, Droplets, Flame } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateHealthMetrics,
  type BiologicalSex,
} from "@/lib/dailyLifeCalc";

const ACTIVITY_LEVELS = [
  { mult: 1.2, label: "นั่งทำงานเป็นหลัก / แทบไม่ออกกำลังกาย (×1.2)" },
  { mult: 1.375, label: "ออกกำลังกายเบาๆ 1–3 วัน/สัปดาห์ (×1.375)" },
  { mult: 1.55, label: "ออกกำลังกายปานกลาง 3–5 วัน/สัปดาห์ (×1.55)" },
  { mult: 1.725, label: "ออกกำลังกายหนัก 6–7 วัน/สัปดาห์ (×1.725)" },
  { mult: 1.9, label: "นักกีฬา / ใช้แรงงานหนักทุกวัน (×1.9)" },
];

export function HealthCalcClient() {
  const [sex, setSex] = useState<BiologicalSex>("male");
  const [age, setAge] = useState<string>("28");
  const [heightCm, setHeightCm] = useState<string>("170");
  const [weightKg, setWeightKg] = useState<string>("65");
  const [activity, setActivity] = useState<number>(1.375);

  const res = useMemo(
    () =>
      calculateHealthMetrics({
        sex,
        age: Number(age) || 25,
        heightCm: Number(heightCm) || 165,
        weightKg: Number(weightKg) || 60,
        activityMultiplier: activity,
      }),
    [sex, age, heightCm, weightKg, activity]
  );

  const isNormalBmi = res.bmiCategory === "สมส่วน (ปกติ)";

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณ BMI, BMR, TDEE & น้ำดื่มต่อวัน"
      description="คำนวณดัชนีมวลกายตามเกณฑ์เอเชีย-แปซิฟิก (WHO Asia-Pacific) พลังงานพื้นฐาน BMR (Mifflin-St Jeor), พลังงานที่ใช้ต่อวัน TDEE และปริมาณน้ำดื่มแนะนำ"
      disclaimer="เป็นการคำนวณค่าพื้นฐานสำหรับวางแผนดูแลสุขภาพและออกกำลังกายทั่วไป ไม่ใช่การวินิจฉัยหรือคำแนะนำทางการแพทย์ หากมีโรคประจำตัวโปรดปรึกษาแพทย์หรือนักโภชนาการ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <HeartPulse className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">ข้อมูลร่างกาย</h2>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSex("male")}
                className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                  sex === "male"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                ชาย
              </button>
              <button
                type="button"
                onClick={() => setSex("female")}
                className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                  sex === "female"
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#E2E8F0] text-slate-600"
                }`}
              >
                หญิง
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  อายุ (ปี)
                </label>
                <input
                  type="number"
                  min={10}
                  max={100}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ส่วนสูง (ซม.)
                </label>
                <input
                  type="number"
                  min={100}
                  max={230}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  น้ำหนัก (กก.)
                </label>
                <input
                  type="number"
                  min={20}
                  max={250}
                  step={0.5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                ระดับกิจกรรมประจำสัปดาห์
              </label>
              <select
                value={activity}
                onChange={(e) => setActivity(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-semibold"
              >
                {ACTIVITY_LEVELS.map((lv) => (
                  <option key={lv.mult} value={lv.mult}>
                    {lv.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {/* BMI Card */}
          <div
            className={`rounded-2xl border p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 ${
              isNormalBmi
                ? "border-[#99F6E4] bg-[#F0FDFA]"
                : "border-[#FDE68A] bg-[#FFFBEB]"
            }`}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                ดัชนีมวลกาย BMI (เกณฑ์เอเชีย-แปซิฟิก)
              </p>
              <p className="mt-1 text-3xl font-bold text-[#1E293B]">
                {res.bmi.toFixed(1)}{" "}
                <span
                  className={`text-base font-bold ${
                    isNormalBmi ? "text-[#0F766E]" : "text-[#B45309]"
                  }`}
                >
                  — {res.bmiCategory}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                เกณฑ์ปกติเอเชีย: 18.5 – 22.9
              </p>
            </div>
            <HeartPulse
              className={`h-10 w-10 ${isNormalBmi ? "text-[#0F766E]" : "text-[#D97706]"}`}
            />
          </div>

          {/* BMR, TDEE, Water */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-1">
              <p className="text-xs font-semibold text-slate-500">
                BMR (พลังงานพื้นฐาน)
              </p>
              <p className="text-2xl font-bold text-[#1E293B]">
                {res.bmr.toLocaleString("th-TH")}
              </p>
              <p className="text-[11px] text-slate-400">kcal / วัน</p>
            </div>
            <div className="rounded-2xl border border-[#99F6E4] bg-white p-4 space-y-1">
              <p className="text-xs font-semibold text-[#0F766E] inline-flex items-center gap-1">
                <Flame className="h-3.5 w-3.5" />
                TDEE (พลังงานที่ใช้จริง)
              </p>
              <p className="text-2xl font-bold text-[#0F766E]">
                {res.tdee.toLocaleString("th-TH")}
              </p>
              <p className="text-[11px] text-slate-500">
                ลดน้ำหนักแบบปลอดภัย ~{Math.max(1200, res.tdee - 400).toLocaleString("th-TH")} kcal
              </p>
            </div>
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-1">
              <p className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1">
                <Droplets className="h-3.5 w-3.5 text-[#0F766E]" />
                น้ำดื่มแนะนำ
              </p>
              <p className="text-2xl font-bold text-[#1E293B]">
                {(res.waterMlPerDay / 1000).toFixed(2)} ลิตร
              </p>
              <p className="text-[11px] text-slate-400">
                ({res.waterMlPerDay.toLocaleString("th-TH")} มล. / วัน)
              </p>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

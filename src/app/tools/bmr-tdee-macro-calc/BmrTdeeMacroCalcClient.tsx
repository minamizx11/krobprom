"use client";

import React, { useMemo, useState } from "react";
import { Copy, HeartPulse } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateBmrTdeeMacro } from "@/lib/workWave21Calc";

const ACTIVITIES = [
  { label: "นั่งทำงานออฟฟิศ ไม่ค่อยออกกำลังกาย (1.2)", value: 1.2 },
  { label: "ออกกำลังกายเบาๆ 1–3 วัน/สัปดาห์ (1.375)", value: 1.375 },
  { label: "ออกกำลังกายปานกลาง 3–5 วัน/สัปดาห์ (1.55)", value: 1.55 },
  { label: "ออกกำลังกายหนัก 6–7 วัน/สัปดาห์ (1.725)", value: 1.725 },
];

export function BmrTdeeMacroCalcClient() {
  const { showToast } = useToast();
  const [sex, setSex] = useState<"male" | "female">("male");
  const [age, setAge] = useState(28);
  const [weightKg, setWeightKg] = useState(68);
  const [heightCm, setHeightCm] = useState(172);
  const [activityMultiplier, setActivityMultiplier] = useState(1.375);
  const [goal, setGoal] = useState<"cut" | "maintain" | "bulk">("cut");

  const res = useMemo(
    () => calculateBmrTdeeMacro({ sex, age, weightKg, heightCm, activityMultiplier, goal }),
    [sex, age, weightKg, heightCm, activityMultiplier, goal]
  );

  const handleCopy = async () => {
    const goalLabel = goal === "cut" ? "ลดไขมัน" : goal === "bulk" ? "เพิ่มกล้ามเนื้อ" : "รักษาน้ำหนัก";
    const text = [
      `🥗 สรุปพลังงานและสารอาหารต่อวัน (${goalLabel})`,
      `• BMR (เผาผลาญพื้นฐาน): ${res.bmr.toLocaleString("th-TH")} kcal/วัน`,
      `• TDEE (ใช้พลังงานรวม): ${res.tdee.toLocaleString("th-TH")} kcal/วัน`,
      `• แคลอรี่เป้าหมาย: ${res.targetCalories.toLocaleString("th-TH")} kcal/วัน`,
      `• Macro แนะนำ: โปรตีน ${res.proteinGrams}g | คาร์บ ${res.carbGrams}g | ไขมัน ${res.fatGrams}g`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผล BMR / TDEE & Macro แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณ BMR, TDEE & สัดส่วนสารอาหาร Macro"
      description="คำนวณพลังงานพื้นฐาน (BMR), พลังงานที่ใช้ต่อวัน (TDEE) และเป้าหมายโปรตีน คาร์บ ไขมันต่อวันตามสูตร Mifflin-St Jeor"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setSex("male")}
              className={`rounded-xl py-2 text-sm font-bold border cursor-pointer ${
                sex === "male"
                  ? "bg-[#0F766E] text-white border-[#0F766E]"
                  : "bg-white text-slate-700 border-[#CBD5E1]"
              }`}
            >
              ชาย
            </button>
            <button
              type="button"
              onClick={() => setSex("female")}
              className={`rounded-xl py-2 text-sm font-bold border cursor-pointer ${
                sex === "female"
                  ? "bg-[#0F766E] text-white border-[#0F766E]"
                  : "bg-white text-slate-700 border-[#CBD5E1]"
              }`}
            >
              หญิง
            </button>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">อายุ (ปี)</label>
              <input
                type="number"
                min={12}
                max={99}
                value={age}
                onChange={(e) => setAge(Math.max(12, Number(e.target.value) || 25))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">น้ำหนัก (กก.)</label>
              <input
                type="number"
                min={25}
                max={250}
                value={weightKg}
                onChange={(e) => setWeightKg(Math.max(25, Number(e.target.value) || 60))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ส่วนสูง (ซม.)</label>
              <input
                type="number"
                min={100}
                max={230}
                value={heightCm}
                onChange={(e) => setHeightCm(Math.max(100, Number(e.target.value) || 170))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ระดับกิจกรรมประจำวัน</label>
            <select
              value={activityMultiplier}
              onChange={(e) => setActivityMultiplier(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
            >
              {ACTIVITIES.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">เป้าหมายของคุณ</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "cut", label: "ลดไขมัน (-400)" },
                { id: "maintain", label: "คงน้ำหนัก" },
                { id: "bulk", label: "เพิ่มกล้าม (+300)" },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoal(g.id as "cut" | "maintain" | "bulk")}
                  className={`rounded-xl py-2 text-xs font-bold border cursor-pointer ${
                    goal === g.id
                      ? "bg-[#0F766E] text-white border-[#0F766E]"
                      : "bg-white text-slate-700 border-[#CBD5E1]"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            * เป็นค่าประมาณการโภชนาการทั่วไปสำหรับผู้ใหญ่สุขภาพแข็งแรง ไม่ใช่คำแนะนำทางการแพทย์
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <HeartPulse className="h-5 w-5" />
            <h2 className="text-sm font-bold">พลังงานและ Macro แนะนำต่อวัน</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
            <p className="text-xs font-semibold text-slate-500">แคลอรี่เป้าหมายต่อวัน</p>
            <p className="text-3xl font-extrabold text-[#0F766E]">
              {res.targetCalories.toLocaleString("th-TH")} kcal
            </p>
            <p className="text-xs text-slate-500 mt-1">
              BMR: {res.bmr.toLocaleString("th-TH")} kcal • TDEE: {res.tdee.toLocaleString("th-TH")} kcal
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">โปรตีน (30%)</p>
              <p className="text-lg font-extrabold text-[#0F766E]">{res.proteinGrams}g</p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">คาร์บ (45%)</p>
              <p className="text-lg font-extrabold text-[#1E293B]">{res.carbGrams}g</p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] text-slate-500">ไขมัน (25%)</p>
              <p className="text-lg font-extrabold text-[#D97706]">{res.fatGrams}g</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกเป้าหมายแคลอรี่
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

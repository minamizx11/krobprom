"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { evaluateTcasChoices, type TcasChoiceInput } from "@/lib/studentWave14Calc";

const INITIAL_CHOICES: TcasChoiceInput[] = [
  { id: "1", program: "วิศวกรรมคอมพิวเตอร์ (ม.เป้าหมายหลัก)", myScore: 68.5, lastYearMin: 71.2 },
  { id: "2", program: "วิทยาการคอมพิวเตอร์ (ม.อันดับ 2)", myScore: 68.5, lastYearMin: 67.8 },
  { id: "3", program: "เทคโนโลยีสารสนเทศ (ม.ปลอดภัย)", myScore: 68.5, lastYearMin: 63.0 },
];

export function TcasRankHelperClient() {
  const [choices, setChoices] = useState<TcasChoiceInput[]>(INITIAL_CHOICES);

  const ranked = useMemo(() => evaluateTcasChoices(choices), [choices]);

  const addChoice = () => {
    if (choices.length >= 10) return;
    setChoices((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        program: `อันดับที่ ${prev.length + 1}`,
        myScore: 60,
        lastYearMin: 60,
      },
    ]);
  };

  const updateChoice = (id: string, patch: Partial<TcasChoiceInput>) => {
    setChoices((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const removeChoice = (id: string) => {
    setChoices((prev) => (prev.length > 1 ? prev.filter((c) => c.id !== id) : prev));
  };

  const tierStyle = (tier: "reach" | "target" | "safe") => {
    if (tier === "safe") return "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]";
    if (tier === "reach") return "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]";
    return "bg-slate-100 text-slate-700 border-slate-200";
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ช่วยจัดอันดับคณะ TCAS (Reach / Target / Safe)"
      description="เปรียบเทียบคะแนนของคุณกับคะแนนต่ำสุดปีก่อน (สูงสุด 10 อันดับ) และเรียงลำดับความเสี่ยงจากอันดับลุ้นสูงไปหาอันดับปลอดภัย"
      disclaimer="เป็นการเปรียบเทียบส่วนต่างคะแนนกับสถิติปีก่อนเท่านั้น ไม่ใช่ระบบคำนวณอย่างเป็นทางการของ ทปอ. และคะแนนต่ำสุดแต่ละปีอาจเปลี่ยนแปลงตามจำนวนผู้สมัครและข้อสอบ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1E293B]">
              กรอกคณะและคะแนน ({choices.length}/10 อันดับ)
            </h2>
            <button
              type="button"
              onClick={addChoice}
              disabled={choices.length >= 10}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] disabled:opacity-40 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มคณะ
            </button>
          </div>

          <div className="space-y-3">
            {choices.map((c, idx) => (
              <div
                key={c.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="col-span-12 sm:col-span-5">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    คณะ / สาขา #{idx + 1}
                  </label>
                  <input
                    type="text"
                    value={c.program}
                    onChange={(e) => updateChoice(c.id, { program: e.target.value })}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    คะแนนเรา
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    value={c.myScore}
                    onChange={(e) => updateChoice(c.id, { myScore: Number(e.target.value) })}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm font-bold text-[#1E293B]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    ต่ำสุดปีก่อน
                  </label>
                  <input
                    type="number"
                    step={0.1}
                    value={c.lastYearMin}
                    onChange={(e) => updateChoice(c.id, { lastYearMin: Number(e.target.value) })}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm font-bold text-[#1E293B]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeChoice(c.id)}
                    aria-label="ลบรายการ"
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
          <div className="text-xs font-bold uppercase text-[#0F766E]">
            ลำดับแนะนำ (เรียงจากลุ้นสูง → ปลอดภัย)
          </div>
          <div className="space-y-2.5">
            {ranked.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-2xs space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-sm font-bold text-[#1E293B]">
                    อันดับ {idx + 1}: {item.program || "ไม่ระบุชื่อคณะ"}
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${tierStyle(item.tier)}`}
                  >
                    {item.diff >= 0 ? `+${item.diff}` : item.diff}
                  </span>
                </div>
                <div className="text-xs text-slate-600">{item.tierLabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { CheckSquare, Copy, Plus, RotateCcw, Square } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface OnboardingItem {
  id: string;
  phase: "ก่อนเริ่มงาน" | "วันแรก (Day 1)" | "สัปดาห์แรก (Week 1)" | "30–90 วัน (ทดลองงาน)";
  text: string;
  done: boolean;
}

const PHASES: OnboardingItem["phase"][] = [
  "ก่อนเริ่มงาน",
  "วันแรก (Day 1)",
  "สัปดาห์แรก (Week 1)",
  "30–90 วัน (ทดลองงาน)",
];

const INITIAL_ITEMS: OnboardingItem[] = [
  { id: "o1", phase: "ก่อนเริ่มงาน", text: "จัดเตรียมบัญชีอีเมลองค์กร, Slack/LINE กลุ่มงาน และสิทธิ์ Git/Drive", done: false },
  { id: "o2", phase: "ก่อนเริ่มงาน", text: "เตรียมโน้ตบุ๊ก/อุปกรณ์สำนักงาน และบัตรพนักงานหรือคีย์การ์ด", done: false },
  { id: "o3", phase: "วันแรก (Day 1)", text: "เซ็นสัญญาจ้าง ส่งเอกสาร HR (สำเนาบัตร, บุ๊กแบงก์, ประกันสังคม)", done: false },
  { id: "o4", phase: "วันแรก (Day 1)", text: "แนะนำตัวกับทีม, Buddy พี่เลี้ยง และพาเดินดูพื้นที่สำนักงาน", done: false },
  { id: "o5", phase: "วันแรก (Day 1)", text: "อธิบายเวลางาน, การลา, การเบิกจ่าย และกฎพื้นฐานของบริษัท", done: false },
  { id: "o6", phase: "สัปดาห์แรก (Week 1)", text: "ประชุม 1-on-1 กับหัวหน้าเพื่อชี้แจงบทบาทและเป้าหมายช่วงทดลองงาน", done: false },
  { id: "o7", phase: "สัปดาห์แรก (Week 1)", text: "มอบหมาย Starter Task ชิ้นแรกพร้อมแหล่งคู่มือ/เอกสารสำคัญ", done: false },
  { id: "o8", phase: "30–90 วัน (ทดลองงาน)", text: "Check-in รอบ 30 วัน — รับฟังฟีดแบ็กและปัญหาที่ติดขัด", done: false },
  { id: "o9", phase: "30–90 วัน (ทดลองงาน)", text: "ประเมินผลทดลองงานรอบ 60–90 วัน และแจ้งผลยืนยันผ่านโปร", done: false },
];

export function OnboardingChecklistClient() {
  const { showToast } = useToast();
  const [employeeName, setEmployeeName] = useState("พนักงานใหม่");
  const [roleTitle, setRoleTitle] = useState("ตำแหน่งงาน");
  const [items, setItems] = useState<OnboardingItem[]>(INITIAL_ITEMS);
  const [newText, setNewText] = useState("");
  const [newPhase, setNewPhase] = useState<OnboardingItem["phase"]>("วันแรก (Day 1)");

  const stats = useMemo(() => {
    const doneCount = items.filter((i) => i.done).length;
    const pct = items.length > 0 ? Math.round((doneCount / items.length) * 100) : 0;
    return { doneCount, total: items.length, pct };
  }, [items]);

  const toggleItem = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) {
      showToast("กรุณาพิมพ์รายการที่ต้องการเพิ่ม", "warning");
      return;
    }
    setItems((prev) => [...prev, { id: `${Date.now()}`, phase: newPhase, text: trimmed, done: false }]);
    setNewText("");
  };

  const handleCopy = async () => {
    const lines = [
      `✅ เช็กลิสต์ Onboarding พนักงานใหม่: ${employeeName} (${roleTitle})`,
      `ความคืบหน้า: ${stats.doneCount}/${stats.total} รายการ (${stats.pct}%)`,
    ];
    for (const phase of PHASES) {
      const group = items.filter((i) => i.phase === phase);
      if (group.length === 0) continue;
      lines.push(`\n📌 ${phase}`);
      group.forEach((item) => {
        lines.push(`${item.done ? "[x]" : "[ ]"} ${item.text}`);
      });
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกเช็กลิสต์ Onboarding แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เช็กลิสต์รับพนักงานใหม่ (Onboarding Checklist)"
      description="รายการเตรียมความพร้อมรับพนักงานใหม่ตั้งแต่ก่อนเริ่มงาน วันแรก สัปดาห์แรก จนถึงรอบประเมินทดลองงาน พร้อมติ๊กติดตามและคัดลอกส่งทีม HR/หัวหน้า"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อพนักงานใหม่</label>
              <input
                type="text"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ตำแหน่ง / แผนก</label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#0F766E]">
                ความคืบหน้า: {stats.doneCount} / {stats.total} รายการ
              </span>
              <span className="text-[#1E293B]">{stats.pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกเช็กลิสต์
            </button>
            <button
              type="button"
              onClick={() => setItems(INITIAL_ITEMS)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              รีเซ็ตค่าเริ่มต้น
            </button>
          </div>
        </div>

        <form
          onSubmit={addItem}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="เพิ่มรายการ Onboarding เฉพาะของบริษัท..."
            className="flex-1 rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
          />
          <select
            value={newPhase}
            onChange={(e) => setNewPhase(e.target.value as OnboardingItem["phase"])}
            className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
          >
            {PHASES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            เพิ่มรายการ
          </button>
        </form>

        <div className="grid gap-4 md:grid-cols-2">
          {PHASES.map((phase) => {
            const phaseItems = items.filter((i) => i.phase === phase);
            return (
              <div key={phase} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2.5">
                <h2 className="text-sm font-bold text-[#0F766E]">{phase}</h2>
                <div className="space-y-2">
                  {phaseItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className="w-full text-left flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-2.5 hover:bg-[#F0FDFA] transition-colors cursor-pointer"
                    >
                      {item.done ? (
                        <CheckSquare className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm leading-snug ${
                          item.done ? "line-through text-slate-400" : "text-[#1E293B]"
                        }`}
                      >
                        {item.text}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

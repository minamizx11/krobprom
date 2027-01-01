"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateGroupWorkload, type GroupTaskItem } from "@/lib/studentWave16Calc";

const INITIAL_TASKS: GroupTaskItem[] = [
  { id: "1", title: "ค้นคว้าข้อมูล + บทที่ 1-2", assignee: "มิ้น", points: 3 },
  { id: "2", title: "ทำแบบสอบถาม + วิเคราะห์ผล", assignee: "ก้อง", points: 3 },
  { id: "3", title: "ออกแบบสไลด์ + จัดรูปเล่ม", assignee: "ฟ้า", points: 2 },
  { id: "4", title: "สรุปสคริปต์พูดพรีเซนต์", assignee: "ฟ้า", points: 2 },
];

export function GroupTaskSplitterClient() {
  const { showToast } = useToast();
  const [tasks, setTasks] = useState<GroupTaskItem[]>(INITIAL_TASKS);

  const summary = useMemo(() => calculateGroupWorkload(tasks), [tasks]);

  const addTask = () => {
    setTasks((prev) => [
      ...prev,
      { id: String(Date.now()), title: `งานย่อยที่ ${prev.length + 1}`, assignee: "", points: 2 },
    ]);
  };

  const updateTask = (id: string, patch: Partial<GroupTaskItem>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  };

  const removeTask = (id: string) => {
    setTasks((prev) => (prev.length > 1 ? prev.filter((t) => t.id !== id) : prev));
  };

  const copyLineSummary = async () => {
    const lines = [
      "📋 สรุปการแบ่งหน้าที่งานกลุ่ม",
      ...tasks.map((t, i) => `${i + 1}. ${t.title} → ${t.assignee || "ยังไม่ระบุ"} (น้ำหนัก ${t.points})`),
      "",
      "📊 สัดส่วนภาระงาน:",
      ...summary.map((s) => `- ${s.name}: ${s.taskCount} งาน (${s.percent}%)`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      showToast("คัดลอกสรุปส่ง LINE กลุ่มแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แบ่งหน้าที่ & เช็กสัดส่วนงานกลุ่ม (Group Task Splitter)"
      description="ลิสต์งานย่อย กำหนดผู้รับผิดชอบและค่าน้ำหนัก เพื่อตรวจสอบว่าภาระงานในกลุ่มสมดุลกันหรือไม่ พร้อมคัดลอกส่งแชทกลุ่ม"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1E293B]">รายการงานย่อย ({tasks.length})</h2>
            <button
              type="button"
              onClick={addTask}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มงาน
            </button>
          </div>

          <div className="space-y-2.5">
            {tasks.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="col-span-12 sm:col-span-6">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">ชื่องาน</label>
                  <input
                    type="text"
                    value={t.title}
                    onChange={(e) => updateTask(t.id, { title: e.target.value })}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">ผู้รับผิดชอบ</label>
                  <input
                    type="text"
                    value={t.assignee}
                    onChange={(e) => updateTask(t.id, { assignee: e.target.value })}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                  />
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">น้ำหนัก</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={t.points}
                    onChange={(e) => updateTask(t.id, { points: Number(e.target.value) })}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm font-bold text-[#0F766E]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeTask(t.id)}
                    aria-label="ลบงาน"
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#0F766E]">สัดส่วนภาระงานรายคน</span>
            <button
              type="button"
              onClick={copyLineSummary}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกส่ง LINE
            </button>
          </div>

          <div className="space-y-3">
            {summary.map((s) => (
              <div key={s.name} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-sm font-bold text-[#1E293B]">
                  <span>{s.name}</span>
                  <span className="text-[#0F766E]">
                    {s.percent}% ({s.taskCount} งาน)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#0F766E]" style={{ width: `${s.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, Printer, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface GanttTask {
  id: string;
  name: string;
  owner: string;
  startWeek: number;
  durationWeeks: number;
  color: string;
}

const COLORS = [
  { label: "เขียวหลัก", value: "#0F766E" },
  { label: "ส้มอำพัน", value: "#D97706" },
  { label: "น้ำเงิน", value: "#2563EB" },
  { label: "ม่วง", value: "#7C3AED" },
  { label: "ชมพูแดง", value: "#E11D48" },
];

const INITIAL_TASKS: GanttTask[] = [
  { id: "g1", name: "เก็บ Requirement และสรุป Scope", owner: "PM", startWeek: 1, durationWeeks: 2, color: "#0F766E" },
  { id: "g2", name: "ออกแบบ UI/UX และโครงสร้างข้อมูล", owner: "Design", startWeek: 2, durationWeeks: 2, color: "#2563EB" },
  { id: "g3", name: "พัฒนาระบบหลัก (Development)", owner: "Dev Team", startWeek: 4, durationWeeks: 3, color: "#D97706" },
  { id: "g4", name: "ทดสอบ UAT และส่งมอบงาน", owner: "QA / PM", startWeek: 7, durationWeeks: 2, color: "#7C3AED" },
];

export function SimpleGanttBuilderClient() {
  const { showToast } = useToast();
  const [projectTitle, setProjectTitle] = useState("แผนดำเนินงานโปรเจกต์ Q2");
  const [unitLabel, setUnitLabel] = useState<"สัปดาห์" | "วัน">("สัปดาห์");
  const [totalUnits, setTotalUnits] = useState(8);
  const [tasks, setTasks] = useState<GanttTask[]>(INITIAL_TASKS);

  const columns = useMemo(
    () => Array.from({ length: Math.max(4, Math.min(24, totalUnits)) }, (_, idx) => idx + 1),
    [totalUnits]
  );

  const addTask = () => {
    setTasks((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        name: `งานที่ ${prev.length + 1}`,
        owner: "ทีม",
        startWeek: 1,
        durationWeeks: 2,
        color: COLORS[prev.length % COLORS.length].value,
      },
    ]);
  };

  const handleCopyText = async () => {
    const lines = [
      `📊 ตารางแผนงาน (Gantt): ${projectTitle}`,
      ...tasks.map((t, idx) => {
        const end = t.startWeek + t.durationWeeks - 1;
        return `${idx + 1}. ${t.name} [${t.owner}] — ${unitLabel}ที่ ${t.startWeek} ถึง ${end} (${t.durationWeeks} ${unitLabel})`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปแผนงาน Gantt แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างตาราง Gantt Chart อย่างง่าย"
      description="วางไทม์ไลน์โปรเจกต์รายสัปดาห์หรือรายวัน กำหนดผู้รับผิดชอบและแถบสี สั่งพิมพ์ PDF หรือคัดลอกสรุปส่งทีมได้ทันที"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4 print:hidden">
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อโปรเจกต์</label>
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">หน่วยเวลา</label>
              <select
                value={unitLabel}
                onChange={(e) => setUnitLabel(e.target.value as "สัปดาห์" | "วัน")}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
              >
                <option value="สัปดาห์">รายสัปดาห์ (W1, W2...)</option>
                <option value="วัน">รายวัน (D1, D2...)</option>
              </select>
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนช่องเวลา (4–24)</label>
              <input
                type="number"
                min={4}
                max={24}
                value={totalUnits}
                onChange={(e) => setTotalUnits(Math.max(4, Math.min(24, Number(e.target.value) || 8)))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <span className="text-xs font-bold text-slate-600">รายการงาน ({tasks.length} รายการ)</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addTask}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มงาน
              </button>
              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกสรุป
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                พิมพ์ / PDF
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
              >
                <div className="col-span-12 sm:col-span-4">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ชื่องาน</label>
                  <input
                    type="text"
                    value={task.name}
                    onChange={(e) =>
                      setTasks((p) => p.map((x) => (x.id === task.id ? { ...x, name: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#1E293B]"
                  />
                </div>
                <div className="col-span-6 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ผู้รับผิดชอบ</label>
                  <input
                    type="text"
                    value={task.owner}
                    onChange={(e) =>
                      setTasks((p) => p.map((x) => (x.id === task.id ? { ...x, owner: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#1E293B]"
                  />
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">เริ่ม ({unitLabel})</label>
                  <input
                    type="number"
                    min={1}
                    max={columns.length}
                    value={task.startWeek}
                    onChange={(e) =>
                      setTasks((p) =>
                        p.map((x) =>
                          x.id === task.id ? { ...x, startWeek: Math.max(1, Number(e.target.value) || 1) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold text-[#1E293B]"
                  />
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ระยะเวลา</label>
                  <input
                    type="number"
                    min={1}
                    max={columns.length}
                    value={task.durationWeeks}
                    onChange={(e) =>
                      setTasks((p) =>
                        p.map((x) =>
                          x.id === task.id ? { ...x, durationWeeks: Math.max(1, Number(e.target.value) || 1) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold text-[#1E293B]"
                  />
                </div>
                <div className="col-span-10 sm:col-span-1">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">สี</label>
                  <select
                    value={task.color}
                    onChange={(e) =>
                      setTasks((p) => p.map((x) => (x.id === task.id ? { ...x, color: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-1 py-1.5 text-xs"
                  >
                    {COLORS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setTasks((p) => p.filter((x) => x.id !== task.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="ลบงาน"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="keep-light rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs overflow-x-auto">
          <h2 className="text-base font-bold text-[#1E293B] mb-4">{projectTitle}</h2>
          <table className="w-full border-collapse min-w-[640px] text-xs">
            <thead>
              <tr className="bg-[#F8FAFC] border-y border-[#E2E8F0]">
                <th className="py-2 px-3 text-left font-bold text-[#1E293B] w-56">งาน / ผู้รับผิดชอบ</th>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="py-2 px-1 text-center font-semibold text-slate-500 border-l border-[#E2E8F0]"
                  >
                    {unitLabel === "สัปดาห์" ? `W${col}` : `D${col}`}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => {
                const start = Math.max(1, task.startWeek);
                const end = start + Math.max(1, task.durationWeeks) - 1;
                return (
                  <tr key={task.id} className="border-b border-[#E2E8F0]">
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-[#1E293B]">{task.name}</div>
                      <div className="text-[11px] text-slate-500">{task.owner}</div>
                    </td>
                    {columns.map((col) => {
                      const active = col >= start && col <= end;
                      const isStart = col === start;
                      const isEnd = col === end;
                      return (
                        <td key={col} className="p-1 border-l border-[#F1F5F9]">
                          {active && (
                            <div
                              className={`h-6 w-full ${isStart ? "rounded-l-md" : ""} ${
                                isEnd ? "rounded-r-md" : ""
                              }`}
                              style={{ backgroundColor: task.color }}
                              title={`${task.name} (${unitLabel}ที่ ${start}–${end})`}
                            />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </ToolShell>
  );
}

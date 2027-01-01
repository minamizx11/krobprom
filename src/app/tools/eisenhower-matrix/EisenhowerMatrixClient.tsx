"use client";

import React, { useState } from "react";
import { Copy, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type QuadrantId = "q1" | "q2" | "q3" | "q4";

interface MatrixTask {
  id: string;
  text: string;
  quadrant: QuadrantId;
  done: boolean;
}

const QUADRANTS: {
  id: QuadrantId;
  title: string;
  subtitle: string;
  badge: string;
  borderClass: string;
  headerBg: string;
  badgeBg: string;
}[] = [
  {
    id: "q1",
    title: "1. ทำทันที (Do First)",
    subtitle: "ด่วน + สำคัญ — วิกฤต, เดดไลน์วันนี้, ปัญหาลูกค้าเร่งด่วน",
    badge: "ด่วน & สำคัญ",
    borderClass: "border-rose-200",
    headerBg: "bg-rose-50",
    badgeBg: "bg-rose-600 text-white",
  },
  {
    id: "q2",
    title: "2. วางแผนทำ (Schedule)",
    subtitle: "ไม่ด่วน + สำคัญ — วางแผนระยะยาว, พัฒนาทักษะ, ป้องกันปัญหา",
    badge: "สำคัญ แต่ไม่ด่วน",
    borderClass: "border-[#99F6E4]",
    headerBg: "bg-[#F0FDFA]",
    badgeBg: "bg-[#0F766E] text-white",
  },
  {
    id: "q3",
    title: "3. มอบหมาย (Delegate)",
    subtitle: "ด่วน + ไม่สำคัญ — แทรกกลางวัน, อีเมล/ประชุมที่คนอื่นทำแทนได้",
    badge: "ด่วน แต่ไม่สำคัญ",
    borderClass: "border-[#FDE68A]",
    headerBg: "bg-[#FFFBEB]",
    badgeBg: "bg-[#D97706] text-white",
  },
  {
    id: "q4",
    title: "4. ตัดทิ้ง / ลดเวลา (Eliminate)",
    subtitle: "ไม่ด่วน + ไม่สำคัญ — งานเสียเวลา, แจ้งเตือนไม่จำเป็น",
    badge: "ไม่ด่วน & ไม่สำคัญ",
    borderClass: "border-slate-200",
    headerBg: "bg-slate-50",
    badgeBg: "bg-slate-500 text-white",
  },
];

const INITIAL_TASKS: MatrixTask[] = [
  { id: "t1", text: "ส่งสรุปรายงานประจำเดือนให้หัวหน้าก่อน 17:00 น.", quadrant: "q1", done: false },
  { id: "t2", text: "วางแผน OKR ไตรมาสหน้าและปรับเวิร์กโฟลว์ทีม", quadrant: "q2", done: false },
  { id: "t3", text: "ประสานงานจองห้องประชุมและจัดเอกสารเบิกจ่าย", quadrant: "q3", done: false },
  { id: "t4", text: "เช็กแชตกลุ่มที่ไม่เกี่ยวข้องกับงานหลักระหว่างวัน", quadrant: "q4", done: false },
];

export function EisenhowerMatrixClient() {
  const { showToast } = useToast();
  const [tasks, setTasks] = useState<MatrixTask[]>(INITIAL_TASKS);
  const [newTaskText, setNewTaskText] = useState("");
  const [selectedQuadrant, setSelectedQuadrant] = useState<QuadrantId>("q1");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTaskText.trim();
    if (!trimmed) {
      showToast("กรุณาพิมพ์ชื่องานก่อนเพิ่ม", "warning");
      return;
    }
    setTasks((prev) => [
      ...prev,
      { id: `${Date.now()}`, text: trimmed, quadrant: selectedQuadrant, done: false },
    ]);
    setNewTaskText("");
  };

  const toggleDone = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const moveQuadrant = (id: string, quadrant: QuadrantId) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, quadrant } : t)));
  };

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCopySummary = async () => {
    const lines = ["📋 สรุปลำดับความสำคัญงาน (Eisenhower Matrix)"];
    for (const q of QUADRANTS) {
      const qTasks = tasks.filter((t) => t.quadrant === q.id);
      lines.push(`\n${q.title} (${qTasks.length} รายการ)`);
      if (qTasks.length === 0) {
        lines.push("- ไม่มีรายการ");
      } else {
        qTasks.forEach((t) => {
          lines.push(`${t.done ? "[x]" : "[ ]"} ${t.text}`);
        });
      }
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุป Eisenhower Matrix แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จัดลำดับงาน Eisenhower Matrix (4 ช่อง)"
      description="แยกงานตามความด่วนและความสำคัญเป็น 4 ช่อง (ทำทันที / วางแผน / มอบหมาย / ตัดทิ้ง) ย้ายช่องและคัดลอกสรุปได้ทันที"
    >
      <div className="space-y-5">
        <form
          onSubmit={addTask}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="พิมพ์งานที่ต้องทำ เช่น ปิดยอดเอกสาร, ตรวจ PR, เตรียมสไลด์..."
            className="flex-1 rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#1E293B]"
          />
          <select
            value={selectedQuadrant}
            onChange={(e) => setSelectedQuadrant(e.target.value as QuadrantId)}
            className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-semibold text-[#1E293B]"
          >
            {QUADRANTS.map((q) => (
              <option key={q.id} value={q.id}>
                {q.title}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            เพิ่มงาน
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกสรุป
          </button>
        </form>

        <div className="grid gap-4 md:grid-cols-2">
          {QUADRANTS.map((q) => {
            const qTasks = tasks.filter((t) => t.quadrant === q.id);
            return (
              <div
                key={q.id}
                className={`rounded-2xl border ${q.borderClass} bg-white overflow-hidden shadow-xs flex flex-col`}
              >
                <div className={`${q.headerBg} px-4 py-3 border-b ${q.borderClass}`}>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-[#1E293B]">{q.title}</h2>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${q.badgeBg}`}>
                      {q.badge} ({qTasks.length})
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{q.subtitle}</p>
                </div>

                <div className="p-3.5 space-y-2 flex-1 min-h-[160px]">
                  {qTasks.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-8">ยังไม่มีรายการในช่องนี้</p>
                  ) : (
                    qTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-start gap-2 rounded-xl border border-slate-100 bg-[#F8FAFC] p-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => toggleDone(task.id)}
                          className="mt-0.5 text-[#0F766E] cursor-pointer"
                          aria-label="สลับสถานะเสร็จสิ้น"
                        >
                          {task.done ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-400" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm leading-snug ${
                              task.done ? "line-through text-slate-400" : "text-[#1E293B]"
                            }`}
                          >
                            {task.text}
                          </p>
                          <div className="mt-1.5 flex items-center gap-2">
                            <select
                              value={task.quadrant}
                              onChange={(e) => moveQuadrant(task.id, e.target.value as QuadrantId)}
                              className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-600"
                            >
                              {QUADRANTS.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  ย้ายไป: {opt.title}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeTask(task.id)}
                          className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                          aria-label="ลบงาน"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

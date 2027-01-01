"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Plus, Trash2, BookOpen } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateExamStudyPlan,
  type ExamCountdownItem,
} from "@/lib/studentWave12Calc";

const STORAGE_KEY = "krobprom_exam_countdown_v1";

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDaysIso(days: number): string {
  const d = new Date(Date.now() + days * 86_400_000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const DEFAULT_EXAMS: ExamCountdownItem[] = [
  {
    id: "ex-1",
    subject: "สถิติเพื่อการวิจัย",
    examDate: addDaysIso(5),
    totalChapters: 8,
    completedChapters: 2,
  },
  {
    id: "ex-2",
    subject: "การเขียนโปรแกรมเว็บ",
    examDate: addDaysIso(12),
    totalChapters: 10,
    completedChapters: 4,
  },
];

export function ExamCountdownClient() {
  const [exams, setExams] = useState<ExamCountdownItem[]>(() => {
    if (typeof window === "undefined") return DEFAULT_EXAMS;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_EXAMS;
  });

  const [subject, setSubject] = useState("");
  const [examDate, setExamDate] = useState(addDaysIso(7));
  const [totalChapters, setTotalChapters] = useState(6);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
    } catch {
      // ignore
    }
  }, [exams]);

  const todayIso = useMemo(() => getTodayIso(), []);
  const plan = useMemo(
    () => calculateExamStudyPlan(exams, todayIso),
    [exams, todayIso]
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setExams((prev) => [
      ...prev,
      {
        id: `ex-${Date.now()}`,
        subject: subject.trim(),
        examDate,
        totalChapters: Math.max(1, totalChapters),
        completedChapters: 0,
      },
    ]);
    setSubject("");
  };

  const adjustCompleted = (id: string, delta: number) => {
    setExams((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = Math.min(
          item.totalChapters,
          Math.max(0, item.completedChapters + delta)
        );
        return { ...item, completedChapters: next };
      })
    );
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="นับถอยหลังวันสอบ & แผนอ่านหนังสือ"
      description="เพิ่มรายวิชาสอบพร้อมจำนวนบทที่ต้องอ่าน ระบบจะเรียงวิชาที่ใกล้สอบที่สุดและคำนวณจำนวนบทที่ต้องอ่านต่อวันให้โดยอัตโนมัติ (บันทึกไว้ในเครื่องของคุณ)"
    >
      <div className="space-y-6">
        <form
          onSubmit={handleAdd}
          className="grid gap-3 sm:grid-cols-12 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs items-end"
        >
          <div className="sm:col-span-5">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ชื่อวิชา
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="เช่น แคลคูลัส 1, กฎหมายธุรกิจ..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              วันสอบ
            </label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              จำนวนบท
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={totalChapters}
              onChange={(e) => setTotalChapters(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              เพิ่มวิชา
            </button>
          </div>
        </form>

        <div className="grid gap-4 md:grid-cols-2">
          {plan.map((item) => {
            const pct =
              item.totalChapters > 0
                ? Math.round((item.completedChapters / item.totalChapters) * 100)
                : 0;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[#1E293B]">
                      {item.subject}
                    </h3>
                    <p className="text-xs text-slate-500">วันสอบ: {item.examDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        item.urgency === "urgent" || item.urgency === "today"
                          ? "bg-rose-50 text-rose-700"
                          : item.urgency === "soon"
                            ? "bg-[#FFFBEB] text-[#B45309]"
                            : item.urgency === "passed"
                              ? "bg-slate-100 text-slate-500"
                              : "bg-[#F0FDFA] text-[#0F766E]"
                      }`}
                    >
                      {item.daysLeft < 0
                        ? "สอบผ่านไปแล้ว"
                        : item.daysLeft === 0
                          ? "สอบวันนี้!"
                          : `อีก ${item.daysLeft} วัน`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setExams((prev) => prev.filter((x) => x.id !== item.id))
                      }
                      aria-label="ลบวิชา"
                      className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                    <span>
                      อ่านแล้ว {item.completedChapters} / {item.totalChapters} บท
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F766E] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {item.chaptersLeft === 0
                      ? "อ่านครบทุกบทแล้ว!"
                      : `ควรอ่านเฉลี่ย ${item.chaptersPerDay} บท/วัน`}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustCompleted(item.id, -1)}
                      className="rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      -1 บท
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustCompleted(item.id, 1)}
                      className="rounded-lg bg-[#0F766E] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
                    >
                      +1 บท
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

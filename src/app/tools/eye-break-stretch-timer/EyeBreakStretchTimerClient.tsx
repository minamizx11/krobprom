"use client";

import React, { useEffect, useState } from "react";
import { Eye, Pause, Play, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

const WORK_SECONDS = 20 * 60;
const BREAK_SECONDS = 20;

const STRETCHES = [
  { title: "1. มองไกล 20 ฟุต (6 เมตร)", desc: "ละสายตาจากหน้าจอ มองออกไปนอกหน้าต่างหรือวัตถุระยะไกล 20 วินาที พร้อมกะพริบตาช้าๆ" },
  { title: "2. ยืดคอด้านข้าง", desc: "เอียงศีรษะไปด้านขวาค้างไว้ 10 วินาที แล้วสลับด้านซ้าย คลายกล้ามเนื้อบ่าและต้นคอ" },
  { title: "3. หมุนหัวไหล่ไปด้านหลัง", desc: "หมุนไหล่เป็นวงกลมกว้างๆ ไปด้านหลังช้าๆ 10 รอบ เปิดหน้าอกลดอาการหลังค่อม" },
  { title: "4. ยืดข้อมือและนิ้ว", desc: "เหยียดแขนตรงไปข้างหน้า ใช้มืออีกข้างดึงปลายนิ้วเข้าหาตัวเบาๆ ค้างข้างละ 10 วินาที" },
];

function formatMmSs(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function EyeBreakStretchTimerClient() {
  const [phase, setPhase] = useState<"work" | "break">("work");
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS);
  const [running, setRunning] = useState(false);
  const [completedBreaks, setCompletedBreaks] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        if (phase === "work") {
          setPhase("break");
          return BREAK_SECONDS;
        }
        setPhase("work");
        setCompletedBreaks((c) => c + 1);
        return WORK_SECONDS;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ตัวจับเวลาพักสายตา 20-20-20 & ยืดเหยียดออฟฟิศซินโดรม"
      description="ทุกๆ 20 นาทีของการทำงานหน้าจอ พักสายตามองไกล 20 ฟุต นาน 20 วินาที พร้อมท่ายืดเหยียดคอบ่าไหล่ทำได้ทันทีบนเก้าอี้"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div
          className={`lg:col-span-6 rounded-2xl border p-6 text-center space-y-4 ${
            phase === "break"
              ? "border-[#FDE68A] bg-[#FFFBEB]"
              : "border-[#99F6E4] bg-[#F0FDFA]"
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-bold border border-slate-200">
            <Eye className="h-4 w-4 text-[#0F766E]" />
            {phase === "work" ? "ช่วงโฟกัสหน้าจอ (20 นาที)" : "พักสายตามองไกล 20 ฟุต! (20 วินาที)"}
          </div>

          <p
            className={`text-6xl font-mono font-extrabold tracking-wider ${
              phase === "break" ? "text-[#D97706]" : "text-[#0F766E]"
            }`}
          >
            {formatMmSs(secondsLeft)}
          </p>

          <p className="text-xs text-slate-600">
            พักสายตาสำเร็จวันนี้: <strong>{completedBreaks} รอบ</strong>
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "พักชั่วคราว" : "เริ่มจับเวลา"}
            </button>
            <button
              type="button"
              onClick={() => {
                setPhase(phase === "work" ? "break" : "work");
                setSecondsLeft(phase === "work" ? BREAK_SECONDS : WORK_SECONDS);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
            >
              สลับช่วงทันที
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setPhase("work");
                setSecondsLeft(WORK_SECONDS);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              รีเซ็ต
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <h2 className="text-sm font-bold text-[#1E293B]">ท่ายืดเหยียดคลายออฟฟิศซินโดรม (1–2 นาที)</h2>
          <div className="space-y-2.5">
            {STRETCHES.map((s) => (
              <div key={s.title} className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3">
                <p className="text-sm font-bold text-[#0F766E]">{s.title}</p>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

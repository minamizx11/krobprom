"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

export function HiitTabataTimerClient() {
  const [workSec, setWorkSec] = useState(20);
  const [restSec, setRestSec] = useState(10);
  const [totalRounds, setTotalRounds] = useState(8);
  const [currentRound, setCurrentRound] = useState(1);
  const [phase, setPhase] = useState<"work" | "rest" | "done">("work");
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [running, setRunning] = useState(false);

  const applyPreset = (w: number, r: number, rounds: number) => {
    setRunning(false);
    setWorkSec(w);
    setRestSec(r);
    setTotalRounds(rounds);
    setCurrentRound(1);
    setPhase("work");
    setSecondsLeft(w);
  };

  useEffect(() => {
    if (!running || phase === "done") return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        if (phase === "work") {
          setPhase("rest");
          return restSec;
        }
        if (currentRound >= totalRounds) {
          setPhase("done");
          setRunning(false);
          return 0;
        }
        setCurrentRound((r) => r + 1);
        setPhase("work");
        return workSec;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, currentRound, totalRounds, workSec, restSec]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ตัวจับเวลาออกกำลังกาย HIIT / Tabata"
      description="ตั้งเวลาช่วงออกแรง (Work) ช่วงพัก (Rest) และจำนวนรอบ พร้อมพรีเซ็ต Tabata 20/10 และ HIIT 40/20"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => applyPreset(20, 10, 8)}
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold hover:border-[#0F766E] cursor-pointer"
            >
              Tabata (20/10 × 8)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(40, 20, 10)}
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold hover:border-[#0F766E] cursor-pointer"
            >
              HIIT กลาง (40/20 × 10)
            </button>
            <button
              type="button"
              onClick={() => applyPreset(45, 15, 6)}
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold hover:border-[#0F766E] cursor-pointer"
            >
              HIIT เข้มข้น (45/15 × 6)
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ออกแรง (วิ)</label>
              <input
                type="number"
                min={5}
                max={300}
                value={workSec}
                onChange={(e) => {
                  const v = Math.max(5, Number(e.target.value) || 20);
                  setWorkSec(v);
                  if (!running && phase === "work") setSecondsLeft(v);
                }}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">พัก (วิ)</label>
              <input
                type="number"
                min={5}
                max={300}
                value={restSec}
                onChange={(e) => setRestSec(Math.max(5, Number(e.target.value) || 10))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนรอบ</label>
              <input
                type="number"
                min={1}
                max={50}
                value={totalRounds}
                onChange={(e) => setTotalRounds(Math.max(1, Number(e.target.value) || 8))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
              />
            </div>
          </div>

          <p className="text-xs text-slate-500">
            เวลารวมทั้งหมด: <strong>{Math.ceil(((workSec + restSec) * totalRounds) / 60)} นาที</strong>
          </p>
        </div>

        <div
          className={`lg:col-span-7 rounded-2xl border p-8 text-center space-y-4 ${
            phase === "work"
              ? "border-[#99F6E4] bg-[#F0FDFA]"
              : phase === "rest"
              ? "border-[#FDE68A] bg-[#FFFBEB]"
              : "border-emerald-200 bg-emerald-50"
          }`}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-bold border border-slate-200">
            <Timer className="h-4 w-4 text-[#0F766E]" />
            {phase === "work"
              ? `WORK — ออกแรงเต็มที่! (รอบ ${currentRound}/${totalRounds})`
              : phase === "rest"
              ? `REST — พักหายใจ (รอบ ${currentRound}/${totalRounds})`
              : "🎉 เสร็จครบทุกรอบแล้ว เยี่ยมมาก!"}
          </div>

          <p
            className={`text-7xl font-mono font-extrabold ${
              phase === "work" ? "text-[#0F766E]" : phase === "rest" ? "text-[#D97706]" : "text-emerald-700"
            }`}
          >
            {String(secondsLeft).padStart(2, "0")}
          </p>

          <div className="flex justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                if (phase === "done") applyPreset(workSec, restSec, totalRounds);
                setRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "พักชั่วคราว" : "เริ่มจับเวลา"}
            </button>
            <button
              type="button"
              onClick={() => applyPreset(workSec, restSec, totalRounds)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              รีเซ็ต
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

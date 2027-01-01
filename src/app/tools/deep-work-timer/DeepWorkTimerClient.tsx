"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

const STORAGE_KEY = "krobprom_deep_work_stats_v1";

interface DeepWorkStats {
  sessions: number;
  totalMinutes: number;
}

export function DeepWorkTimerClient() {
  const [focusMin, setFocusMin] = useState(50);
  const [breakMin, setBreakMin] = useState(10);
  const [phase, setPhase] = useState<"focus" | "break">("focus");
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [running, setRunning] = useState(false);

  const [stats, setStats] = useState<DeepWorkStats>(() => {
    if (typeof window === "undefined") return { sessions: 0, totalMinutes: 0 };
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return { sessions: 0, totalMinutes: 0 };
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setRunning(false);
        if (phase === "focus") {
          setStats((s) => ({ sessions: s.sessions + 1, totalMinutes: s.totalMinutes + focusMin }));
          setPhase("break");
          return breakMin * 60;
        } else {
          setPhase("focus");
          return focusMin * 60;
        }
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, focusMin, breakMin]);

  const applyPreset = (f: number, b: number) => {
    setRunning(false);
    setFocusMin(f);
    setBreakMin(b);
    setPhase("focus");
    setSecondsLeft(f * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ตัวจับเวลา Deep Work & นับรอบอ่านหนังสือ (50/10 & 90/20)"
      description="จับเวลาโฟกัสระยะยาวสำหรับอ่านหนังสือสอบ เขียนรายงาน หรือเขียนโค้ด พร้อมเก็บสถิติจำนวนรอบและนาทีสะสม"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-8 text-center space-y-5">
          <div className="inline-flex rounded-full bg-white px-4 py-1 text-xs font-bold text-[#0F766E] border border-[#99F6E4]">
            {phase === "focus" ? `ช่วงโฟกัส (Deep Work ${focusMin} นาที)` : `ช่วงพักสมอง (${breakMin} นาที)`}
          </div>
          <div className="font-mono text-6xl sm:text-7xl font-extrabold text-[#1E293B]">
            {mm}:{ss}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "หยุดชั่วคราว" : "เริ่มจับเวลา"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft((phase === "focus" ? focusMin : breakMin) * 60);
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-white px-5 py-3 text-sm font-semibold text-[#0F766E] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              รีเซ็ต
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
            <div className="text-xs font-bold text-slate-600">เลือกสูตรเวลาโฟกัส / พัก</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "25 / 5", f: 25, b: 5 },
                { label: "50 / 10", f: 50, b: 10 },
                { label: "90 / 20", f: 90, b: 20 },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => applyPreset(p.f, p.b)}
                  className={`rounded-xl py-2.5 text-sm font-bold cursor-pointer ${
                    focusMin === p.f
                      ? "bg-[#0F766E] text-white"
                      : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#B45309]">สถิติสะสมในเครื่องของคุณ</span>
              <button
                type="button"
                onClick={() => setStats({ sessions: 0, totalMinutes: 0 })}
                className="text-xs font-semibold text-[#B45309] underline cursor-pointer"
              >
                ล้างสถิติ
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-3.5 border border-[#FDE68A]">
                <div className="text-xs text-slate-500">จำนวนรอบที่จบ</div>
                <div className="mt-1 text-2xl font-extrabold text-[#1E293B]">{stats.sessions} รอบ</div>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-[#FDE68A]">
                <div className="text-xs text-slate-500">เวลาโฟกัสรวม</div>
                <div className="mt-1 text-2xl font-extrabold text-[#0F766E]">{stats.totalMinutes} นาที</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

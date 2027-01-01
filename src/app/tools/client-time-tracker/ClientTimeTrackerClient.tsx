"use client";

import React, { useEffect, useState } from "react";
import { Copy, Pause, Play, Plus, RotateCcw, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateBilledAmount } from "@/lib/workWave19Calc";

interface TimeEntry {
  id: string;
  taskName: string;
  seconds: number;
}

function formatHms(totalSec: number): string {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, "0")).join(":");
}

export function ClientTimeTrackerClient() {
  const { showToast } = useToast();
  const [clientName, setClientName] = useState("ลูกค้า A — โปรเจกต์เว็บไซต์");
  const [hourlyRate, setHourlyRate] = useState(800);
  const [currentTask, setCurrentTask] = useState("ออกแบบหน้า Home & แก้ไขตามฟีดแบ็ก");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [entries, setEntries] = useState<TimeEntry[]>([
    { id: "e1", taskName: "ประชุมเก็บ Requirement รอบแรก", seconds: 3600 },
    { id: "e2", taskName: "วางโครง Wireframe + ส่งตรวจ", seconds: 5400 },
  ]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const totalLoggedSeconds = entries.reduce((acc, e) => acc + e.seconds, 0);
  const totalWithLive = totalLoggedSeconds + elapsedSec;
  const totalBilled = calculateBilledAmount(totalWithLive, hourlyRate);

  const logCurrentSession = () => {
    if (elapsedSec <= 0) {
      showToast("ยังไม่มีเวลาที่จับไว้", "warning");
      return;
    }
    setEntries((prev) => [
      { id: `${Date.now()}`, taskName: currentTask.trim() || "งานทั่วไป", seconds: elapsedSec },
      ...prev,
    ]);
    setRunning(false);
    setElapsedSec(0);
    showToast("บันทึกรอบเวลาลงรายการแล้ว", "success");
  };

  const handleCopyTimesheet = async () => {
    const lines = [
      `⏱️ สรุปชั่วโมงทำงาน (Timesheet): ${clientName}`,
      `เรตค่าแรง: ฿${hourlyRate.toLocaleString("th-TH")}/ชั่วโมง`,
      ``,
      ...entries.map(
        (e, idx) =>
          `${idx + 1}. ${e.taskName} — ${formatHms(e.seconds)} (฿${calculateBilledAmount(e.seconds, hourlyRate).toLocaleString("th-TH", { minimumFractionDigits: 2 })})`
      ),
      ``,
      `รวมเวลาทั้งหมด: ${formatHms(totalWithLive)}`,
      `ยอดวางบิลรวม: ฿${totalBilled.toLocaleString("th-TH", { minimumFractionDigits: 2 })}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอก Timesheet ส่งลูกค้าแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จับเวลาทำงานลูกค้า & คำนวณยอดวางบิล (Time Tracker)"
      description="จับเวลาทำงานสดแบบ Stopwatch บันทึกเป็นรายการย่อย และคูณเรตค่าแรงรายชั่วโมงเป็นยอดวางบิลอัตโนมัติ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อลูกค้า / โปรเจกต์</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เรตค่าแรง (บาท/ชั่วโมง)</label>
              <input
                type="number"
                min={0}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">งานที่กำลังทำอยู่</label>
            <input
              type="text"
              value={currentTask}
              onChange={(e) => setCurrentTask(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div className="rounded-2xl bg-[#F0FDFA] border border-[#99F6E4] p-6 text-center space-y-3">
            <p className="text-4xl font-mono font-extrabold text-[#0F766E] tracking-wider">
              {formatHms(elapsedSec)}
            </p>
            <p className="text-xs font-semibold text-slate-600">
              ค่าแรงรอบนี้: ฿
              {calculateBilledAmount(elapsedSec, hourlyRate).toLocaleString("th-TH", {
                minimumFractionDigits: 2,
              })}
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? "พักชั่วคราว" : "เริ่มจับเวลา"}
              </button>
              <button
                type="button"
                onClick={logCurrentSession}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B45309] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                บันทึกรอบนี้
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setElapsedSec(0);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                ล้าง
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-[#1E293B]">รายการบันทึกเวลา ({entries.length})</h2>
              <p className="text-xs text-slate-500">
                รวม {formatHms(totalWithLive)} • ยอดวางบิล{" "}
                <strong className="text-[#0F766E]">
                  ฿{totalBilled.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                </strong>
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyTimesheet}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอก Timesheet
            </button>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1E293B] truncate">{entry.taskName}</p>
                  <p className="text-xs text-slate-500 font-mono">
                    {formatHms(entry.seconds)} • ฿
                    {calculateBilledAmount(entry.seconds, hourlyRate).toLocaleString("th-TH", {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEntries((p) => p.filter((x) => x.id !== entry.id))}
                  className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                  aria-label="ลบรายการ"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

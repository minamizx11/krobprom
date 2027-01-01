"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateSleepCycles } from "@/lib/teenLifestyleCalc";

export function SleepCycleClient() {
  const [mode, setMode] = useState<"wake-at" | "sleep-now">("wake-at");
  const [timeHHMM, setTimeHHMM] = useState("07:00");
  const [fallAsleepMin, setFallAsleepMin] = useState(15);

  const options = calculateSleepCycles(mode, timeHHMM, fallAsleepMin);

  const handleSetNow = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setTimeHHMM(`${hh}:${mm}`);
    setMode("sleep-now");
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณเวลานอน & เวลาตื่นไม่ให้เพลีย (Sleep Cycle)"
      description="คำนวณรอบการนอนหลับ 90 นาที เพื่อให้ตื่นในช่วงหลับตื้น รู้สึกสดชื่นไม่มึนงง"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setMode("wake-at")}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                mode === "wake-at"
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              <Sun className="h-4 w-4" />
              อยากตื่นเวลา... (หาเวลาเข้านอน)
            </button>
            <button
              type="button"
              onClick={handleSetNow}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                mode === "sleep-now"
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              <Moon className="h-4 w-4" />
              จะเข้านอนเวลา... (หาเวลาตื่น)
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {mode === "wake-at" ? "เวลาที่ต้องตื่นนอน" : "เวลาที่จะเข้านอน"}
              </label>
              <input
                type="time"
                value={timeHHMM}
                onChange={(e) => setTimeHHMM(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-lg font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                เวลาเฉลี่ยก่อนผล็อยหลับ (นาที)
              </label>
              <input
                type="number"
                min={0}
                max={60}
                step={5}
                value={fallAsleepMin}
                onChange={(e) =>
                  setFallAsleepMin(Math.max(0, Math.min(60, Number(e.target.value))))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {options.map((opt) => (
            <div
              key={opt.cycles}
              className={`rounded-2xl border p-5 shadow-sm ${
                opt.recommended
                  ? "border-teal-300 bg-teal-50/70 dark:border-teal-700 dark:bg-teal-950/40"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  {opt.cycles} รอบ ({opt.sleepHours} ชม.)
                </span>
                {opt.recommended && (
                  <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white">
                    แนะนำ
                  </span>
                )}
              </div>
              <div className="mt-2 font-mono text-4xl font-bold text-teal-900 dark:text-teal-100">
                {opt.timeHHMM}
              </div>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                {opt.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}

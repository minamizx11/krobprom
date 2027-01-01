"use client";

import { useState } from "react";
import { CalendarHeart } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculatePeriodCycle } from "@/lib/teenLifestyleCalc";

const DISCLAIMER =
  "เป็นการคำนวณประมาณการเบื้องต้นตามค่าเฉลี่ยรอบเดือนเท่านั้น ไม่ใช่เครื่องมือทางการแพทย์หรือใช้อ้างอิงเพื่อการคุมกำเนิด";

export function PeriodTrackerClient() {
  const [lastPeriod, setLastPeriod] = useState("2027-01-01");
  const [cycleLength, setCycleLength] = useState(28);
  const [periodDuration, setPeriodDuration] = useState(5);

  const predictions = calculatePeriodCycle(
    lastPeriod,
    cycleLength,
    periodDuration
  );

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณรอบเดือน & วันตกไข่โดยประมาณ"
      description="คาดการณ์รอบเดือน 3 รอบถัดไปพร้อมช่วงวันตกไข่โดยประมาณ ข้อมูลทั้งหมดประมวลผลในเครื่องคุณ 100%"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <CalendarHeart className="h-5 w-5 text-rose-500" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลรอบเดือนล่าสุด
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                วันแรกของประจำเดือนครั้งล่าสุด
              </label>
              <input
                type="date"
                value={lastPeriod}
                onChange={(e) => setLastPeriod(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ระยะห่างรอบเดือนเฉลี่ย ({cycleLength} วัน — ปกติ 21–35 วัน)
              </label>
              <input
                type="range"
                min={21}
                max={45}
                value={cycleLength}
                onChange={(e) => setCycleLength(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                จำนวนวันที่มีประจำเดือน ({periodDuration} วัน)
              </label>
              <input
                type="range"
                min={2}
                max={10}
                value={periodDuration}
                onChange={(e) => setPeriodDuration(Number(e.target.value))}
                className="w-full cursor-pointer accent-teal-700"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {predictions.map((p) => (
            <div
              key={p.cycleNumber}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                  คาดการณ์รอบที่ {p.cycleNumber}
                </span>
                <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  วันตกไข่โดยประมาณ: {p.ovulationIso}
                </span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
                  <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                    ช่วงมีประจำเดือนคาดการณ์
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {p.periodStartIso} → {p.periodEndIso}
                  </div>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-900/60 dark:bg-amber-950/30">
                  <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    ช่วงวันเจริญพันธุ์ / ใกล้ตกไข่ (±2 วัน)
                  </div>
                  <div className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {p.fertileStartIso} → {p.fertileEndIso}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}

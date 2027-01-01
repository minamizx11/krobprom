"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateLectureSpeeds } from "@/lib/studentWave16Calc";

export function LectureSpeedCalcClient() {
  const [hours, setHours] = useState(1);
  const [minutes, setMinutes] = useState(30);
  const [seconds, setSeconds] = useState(0);
  const [videoCount, setVideoCount] = useState(4);

  const results = useMemo(
    () => calculateLectureSpeeds(hours, minutes, seconds, videoCount),
    [hours, minutes, seconds, videoCount]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณเวลาดูคลิปเรียนย้อนหลัง (1.25x / 1.5x / 2x)"
      description="กรอกความยาวคลิปและจำนวนตอนที่ต้องตามเก็บก่อนสอบ เพื่อดูเวลาที่ต้องใช้จริงและเวลาที่ประหยัดได้ในแต่ละสปีด"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชั่วโมง / คลิป</label>
              <input
                type="number"
                min={0}
                max={100}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">นาที / คลิป</label>
              <input
                type="number"
                min={0}
                max={59}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">วินาที / คลิป</label>
              <input
                type="number"
                min={0}
                max={59}
                value={seconds}
                onChange={(e) => setSeconds(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนตอน (คลิป)</label>
              <input
                type="number"
                min={1}
                max={200}
                value={videoCount}
                onChange={(e) => setVideoCount(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#0F766E]"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {results.map((r) => (
            <div
              key={r.speed}
              className={`rounded-2xl border p-5 space-y-1.5 ${
                r.speed === 1.5
                  ? "border-[#99F6E4] bg-[#F0FDFA]"
                  : "border-[#E2E8F0] bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-extrabold text-[#0F766E]">{r.speed}x</span>
                {r.speed === 1.5 && (
                  <span className="rounded-full bg-[#0F766E] px-2 py-0.5 text-[10px] font-bold text-white">
                    แนะนำ
                  </span>
                )}
              </div>
              <div className="text-base font-extrabold text-[#1E293B]">{r.durationFormatted}</div>
              <div className="text-xs text-slate-500">
                {r.speed === 1 ? "ความเร็วปกติ" : `ประหยัดเวลา ${r.savedFormatted}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateDescriptiveStats,
  parseNumberSeries,
} from "@/lib/studentWave13Calc";

export function DescriptiveStatsClient() {
  const [raw, setRaw] = useState("65, 72, 78, 80, 80, 85, 88, 92, 95");

  const stats = useMemo(
    () => calculateDescriptiveStats(parseNumberSeries(raw)),
    [raw]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณสถิติพรรณนาครบชุด (Mean / Median / SD / IQR)"
      description="วางชุดตัวเลข (คั่นด้วยจุลภาค เว้นวรรค หรือขึ้นบรรทัดใหม่) เพื่อสรุปค่าสถิติพื้นฐานครบทุกตัวทันที"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <label className="block text-sm font-bold text-[#1E293B] mb-2">
            ชุดข้อมูลตัวเลข (วางจาก Excel / Google Sheets ได้เลย)
          </label>
          <textarea
            rows={4}
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="เช่น 65, 72, 78, 80, 85..."
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 font-mono text-sm text-[#1E293B]"
          />
        </div>

        {stats.valid ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[
              { label: "จำนวนข้อมูล (n)", val: stats.count },
              { label: "ผลรวม (Sum)", val: stats.sum },
              { label: "ค่าเฉลี่ย (Mean)", val: stats.mean, accent: true },
              { label: "มัธยฐาน (Median)", val: stats.median, accent: true },
              { label: "ฐานนิยม (Mode)", val: stats.modes.length > 0 ? stats.modes.join(", ") : "ไม่มีค่าซ้ำ" },
              { label: "ส่วนเบี่ยงเบนตัวอย่าง (S)", val: stats.sampleSd, accent: true },
              { label: "ส่วนเบี่ยงเบนประชากร (σ)", val: stats.popSd },
              { label: "ความแปรปรวนตัวอย่าง (S²)", val: stats.sampleVariance },
              { label: "ค่าต่ำสุด (Min)", val: stats.min },
              { label: "ค่าสูงสุด (Max)", val: stats.max },
              { label: "พิสัย (Range)", val: stats.range },
              { label: "Q1 / Q3 / IQR", val: `${stats.q1} / ${stats.q3} / ${stats.iqr}` },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border p-4 ${
                  item.accent
                    ? "border-[#99F6E4] bg-[#F0FDFA]"
                    : "border-[#E2E8F0] bg-white"
                }`}
              >
                <div className="text-xs font-semibold text-slate-500">{item.label}</div>
                <div className="mt-1 text-xl font-extrabold text-[#1E293B]">{item.val}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-sm font-semibold text-[#B45309]">
            กรุณากรอกตัวเลขอย่างน้อย 1 ค่า
          </div>
        )}
      </div>
    </ToolShell>
  );
}

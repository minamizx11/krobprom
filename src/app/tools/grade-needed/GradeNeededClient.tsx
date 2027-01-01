"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateGradeNeededTable } from "@/lib/studentWave12Calc";

export function GradeNeededClient() {
  const [currentScore, setCurrentScore] = useState(46);
  const [finalWeight, setFinalWeight] = useState(40);

  const rows = useMemo(
    () => calculateGradeNeededTable(currentScore, finalWeight),
    [currentScore, finalWeight]
  );

  const maxTotalPossible = currentScore + finalWeight;

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณคะแนนสอบปลายภาคที่ต้องทำ (Grade Needed)"
      description="กรอกคะแนนเก็บที่ทำได้แล้วและน้ำหนักคะแนนสอบปลายภาค ระบบจะคำนวณทันทีว่าต้องทำข้อสอบปลายภาคอีกกี่คะแนน (หรือกี่ %) เพื่อคว้าแต่ละเกรดตามเกณฑ์อิงเกณฑ์มาตรฐานไทย (A = 80)"
      disclaimer="เกณฑ์ตัดเกรดแต่ละรายวิชาอาจเป็นแบบอิงกลุ่มหรือกำหนดช่วงคะแนนต่างจาก 80/75/70/65/60/55/50 กรุณาตรวจสอบจากประมวลรายวิชา (Course Syllabus)"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              คะแนนเก็บที่ได้แล้ว (คะแนน)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={currentScore}
              onChange={(e) => setCurrentScore(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              น้ำหนักคะแนนสอบปลายภาค (คะแนน)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={finalWeight}
              onChange={(e) => setFinalWeight(Number(e.target.value))}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
            />
          </div>

          <div className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-4 flex flex-col justify-center">
            <span className="text-xs font-semibold text-[#0F766E]">
              คะแนนรวมสูงสุดที่เป็นไปได้
            </span>
            <span className="mt-1 text-2xl font-extrabold text-[#115E59]">
              {Math.min(100, maxTotalPossible).toFixed(1)} / 100
            </span>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-slate-600">
              <tr>
                <th className="px-4 py-3">เกรดเป้าหมาย</th>
                <th className="px-4 py-3">เกณฑ์ขั้นต่ำ</th>
                <th className="px-4 py-3">ต้องทำปลายภาคเพิ่ม</th>
                <th className="px-4 py-3">คิดเป็น % ของข้อสอบปลายภาค</th>
                <th className="px-4 py-3">สถานะ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {rows.map((row) => (
                <tr key={row.grade} className="hover:bg-[#F8FAFC]/60">
                  <td className="px-4 py-3.5 font-extrabold text-base text-[#1E293B]">
                    {row.grade}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{row.minScore} คะแนน</td>
                  <td className="px-4 py-3.5 font-bold text-[#0F766E]">
                    {row.status === "already_achieved"
                      ? "ครบเกณฑ์แล้ว"
                      : `${row.neededPoints} / ${finalWeight} คะแนน`}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-700">
                    {row.status === "already_achieved"
                      ? "0%"
                      : row.status === "impossible"
                        ? "> 100%"
                        : `${row.neededPercentOfFinal}%`}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.status === "already_achieved" && (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        การันตีแล้ว
                      </span>
                    )}
                    {row.status === "achievable" && (
                      <span className="rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                        ยังมีลุ้น
                      </span>
                    )}
                    {row.status === "impossible" && (
                      <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                        เกินคะแนนเต็ม
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ToolShell>
  );
}

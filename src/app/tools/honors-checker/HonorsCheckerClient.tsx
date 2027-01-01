"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { checkHonorsEligibility } from "@/lib/studentWave14Calc";

export function HonorsCheckerClient() {
  const [gpax, setGpax] = useState(3.42);
  const [firstClassMin, setFirstClassMin] = useState(3.5);
  const [secondClassMin, setSecondClassMin] = useState(3.25);
  const [hasFOrU, setHasFOrU] = useState(false);
  const [exceededStudyPlan, setExceededStudyPlan] = useState(false);

  const res = useMemo(
    () =>
      checkHonorsEligibility({
        gpax,
        hasFOrU,
        exceededStudyPlan,
        firstClassMin,
        secondClassMin,
      }),
    [gpax, hasFOrU, exceededStudyPlan, firstClassMin, secondClassMin]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เช็กเกณฑ์จบ & เกียรตินิยม (Honors Checker)"
      description="ตรวจสอบแนวโน้มเกียรตินิยมอันดับ 1 / อันดับ 2 จาก GPAX และเงื่อนไขหลักของมหาวิทยาลัยไทย"
      disclaimer="ข้อบังคับเกียรตินิยมแต่ละมหาวิทยาลัยอาจแตกต่างกัน (เช่น เกณฑ์ 3.50 vs 3.60 หรือการนับเกรด D/W) กรุณาตรวจสอบกับระเบียบสำนักทะเบียนของสถาบันคุณ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">GPAX ปัจจุบัน</label>
            <input type="number" min={0} max={4} step={0.01} value={gpax} onChange={(e) => setGpax(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เกณฑ์อันดับ 1</label>
              <select value={firstClassMin} onChange={(e) => setFirstClassMin(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]">
                <option value={3.5}>3.50</option>
                <option value={3.6}>3.60</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เกณฑ์อันดับ 2</label>
              <select value={secondClassMin} onChange={(e) => setSecondClassMin(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]">
                <option value={3.25}>3.25</option>
                <option value={3.3}>3.30</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm cursor-pointer">
            <input type="checkbox" checked={hasFOrU} onChange={(e) => setHasFOrU(e.target.checked)} className="h-4 w-4 accent-[#0F766E]" />
            <span>เคยติด F / U หรือลงทะเบียนเรียนซ้ำรายวิชา</span>
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm cursor-pointer">
            <input type="checkbox" checked={exceededStudyPlan} onChange={(e) => setExceededStudyPlan(e.target.checked)} className="h-4 w-4 accent-[#0F766E]" />
            <span>ใช้เวลาเรียนเกินแผนปกติของหลักสูตร</span>
          </label>
        </div>

        <div className="lg:col-span-6">
          <div className={`rounded-2xl border p-6 space-y-3 ${res.eligible ? "border-[#99F6E4] bg-[#F0FDFA]" : "border-[#FDE68A] bg-[#FFFBEB]"}`}>
            <div className="text-xs font-bold uppercase text-[#0F766E]">ผลการประเมินเบื้องต้น</div>
            <div className="text-2xl font-extrabold text-[#1E293B]">{res.headline}</div>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc list-inside">
              {res.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

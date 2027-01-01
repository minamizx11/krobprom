"use client";

import React, { useMemo, useState } from "react";
import { CheckSquare, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateAttendanceQuota } from "@/lib/studyCalc";

export function AttendanceQuotaClient() {
  const [totalClasses, setTotalClasses] = useState<string>("15");
  const [absentCount, setAbsentCount] = useState<string>("1");

  const res = useMemo(
    () =>
      calculateAttendanceQuota(Number(totalClasses) || 1, Number(absentCount) || 0),
    [totalClasses, absentCount]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณโควต้าขาดเรียน 80% (เช็กก่อนติด มส.)"
      description="ตรวจสอบจำนวนครั้งที่ยังสามารถขาดเรียนได้ตามเกณฑ์เวลาเรียนไม่น้อยกว่า 80% ของสถาบันการศึกษาไทย เพื่อป้องกันการหมดสิทธิ์สอบ (มส.)"
    >
      <div className="mx-auto max-w-3xl grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
            <CheckSquare className="h-4 w-4 text-[#0F766E]" />
            <h2 className="text-base font-bold text-[#1E293B]">ข้อมูลคาบเรียน</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              จำนวนคาบเรียนตลอดเทอม (ครั้ง)
            </label>
            <input
              type="number"
              min={1}
              max={200}
              value={totalClasses}
              onChange={(e) => setTotalClasses(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["15", "16", "30", "45"].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setTotalClasses(n)}
                  className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  {n} คาบ
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              จำนวนครั้งที่ขาดไปแล้ว
            </label>
            <input
              type="number"
              min={0}
              max={200}
              value={absentCount}
              onChange={(e) => setAbsentCount(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold"
            />
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div
            className={`rounded-2xl border p-6 space-y-4 ${
              res.status === "safe"
                ? "border-[#99F6E4] bg-[#F0FDFA]"
                : "border-[#FDE68A] bg-[#FFFBEB]"
            }`}
          >
            <div className="flex items-start gap-3">
              {res.status === "safe" ? (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#0F766E] mt-0.5" />
              ) : (
                <AlertTriangle className="h-6 w-6 shrink-0 text-[#D97706] mt-0.5" />
              )}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  สถานะเวลาเรียน (เกณฑ์ 80%)
                </p>
                <h3 className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {res.status === "fail-ms"
                    ? `เกินโควต้าไป ${Math.abs(res.remainingAbsences)} ครั้ง (เสี่ยงติด มส.!)`
                    : res.remainingAbsences === 0
                      ? "โควต้าเต็มแล้ว — ห้ามขาดเพิ่ม!"
                      : `ยังขาดได้อีก ${res.remainingAbsences} ครั้ง`}
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  ต้องเข้าเรียนอย่างน้อย {res.minRequired} จาก {res.totalClasses} คาบ
                  (ขาดได้สูงสุด {res.maxAllowedAbsences} ครั้ง)
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600">เปอร์เซ็นต์เวลาเรียนปัจจุบัน</span>
                <span
                  className={
                    res.attendancePct < 80 ? "text-[#B45309]" : "text-[#0F766E]"
                  }
                >
                  {res.attendancePct.toFixed(1)}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    res.attendancePct < 80 ? "bg-[#D97706]" : "bg-[#0F766E]"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, res.attendancePct))}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

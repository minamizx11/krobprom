"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateTuitionPlan } from "@/lib/studentWave14Calc";

export function TuitionPlannerClient() {
  const [tuitionPerTerm, setTuitionPerTerm] = useState(25000);
  const [termsTotal, setTermsTotal] = useState(8);
  const [scholarshipPerTerm, setScholarshipPerTerm] = useState(5000);
  const [monthsPerTerm, setMonthsPerTerm] = useState(6);

  const res = useMemo(
    () =>
      calculateTuitionPlan({
        tuitionPerTerm,
        termsTotal,
        scholarshipPerTerm,
        monthsPerTerm,
      }),
    [tuitionPerTerm, termsTotal, scholarshipPerTerm, monthsPerTerm]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="วางแผนค่าเทอม & ทุนการศึกษา (Tuition Planner)"
      description="คำนวณค่าเทอมตลอดหลักสูตร หักลบทุนการศึกษา/กยศ. และดูยอดที่ต้องออมต่อเดือนเพื่อให้จ่ายค่าเทอมได้ทันทุกเทอม"
      disclaimer="เป็นการประมาณการเบื้องต้น ไม่รวมค่าธรรมเนียมพิเศษ ค่าหน่วยกิตเพิ่ม หรือค่าครองชีพส่วนตัว"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ค่าเทอมต่อภาคเรียน (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={tuitionPerTerm}
                onChange={(e) => setTuitionPerTerm(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                จำนวนเทอมที่เหลือ / ตลอดหลักสูตร
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={termsTotal}
                onChange={(e) => setTermsTotal(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ทุนการศึกษา / ส่วนลดต่อเทอม (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={scholarshipPerTerm}
                onChange={(e) => setScholarshipPerTerm(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ระยะเวลาเก็บเงินต่อเทอม (เดือน)
              </label>
              <input
                type="number"
                min={1}
                max={12}
                value={monthsPerTerm}
                onChange={(e) => setMonthsPerTerm(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: "ม.รัฐ 4 ปี (18,000 × 8)", t: 18000, n: 8, s: 0, m: 6 },
              { label: "ม.เอกชน (38,000 × 8)", t: 38000, n: 8, s: 10000, m: 6 },
              { label: "หลักสูตรอินเตอร์ (75,000 × 8)", t: 75000, n: 8, s: 15000, m: 6 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setTuitionPerTerm(p.t);
                  setTermsTotal(p.n);
                  setScholarshipPerTerm(p.s);
                  setMonthsPerTerm(p.m);
                }}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-3">
            <div className="text-xs font-bold uppercase text-[#0F766E]">
              เป้าหมายเก็บเงินต่อเดือน
            </div>
            <div className="text-3xl font-extrabold text-[#1E293B]">
              {fmt(res.monthlySaveNeeded)}{" "}
              <span className="text-base font-semibold text-slate-600">บาท / เดือน</span>
            </div>
            <div className="text-sm text-slate-700">
              จ่ายจริงต่อเทอม <strong className="text-[#0F766E]">{fmt(res.netPerTerm)} บาท</strong>{" "}
              (แบ่งเก็บ {Math.max(1, Math.round(monthsPerTerm || 6))} เดือนต่อเทอม)
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">ค่าเทอมรวมก่อนหักทุน</div>
              <div className="mt-1 text-lg font-bold text-[#1E293B]">{fmt(res.grossTotal)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <div className="text-xs text-[#B45309]">ทุน/ส่วนลดรวม</div>
              <div className="mt-1 text-lg font-bold text-[#B45309]">
                -{fmt(res.totalScholarship)} ฿
              </div>
            </div>
            <div className="rounded-xl border border-[#99F6E4] bg-white p-4">
              <div className="text-xs text-[#0F766E]">ยอดสุทธิตลอดหลักสูตร</div>
              <div className="mt-1 text-lg font-bold text-[#0F766E]">{fmt(res.netTotal)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

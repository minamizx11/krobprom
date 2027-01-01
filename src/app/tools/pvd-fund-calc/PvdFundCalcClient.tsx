"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculatePvdProjection } from "@/lib/workWave17Calc";

export function PvdFundCalcClient() {
  const [monthlySalary, setMonthlySalary] = useState(40000);
  const [employeePercent, setEmployeePercent] = useState(5);
  const [employerPercent, setEmployerPercent] = useState(5);
  const [annualReturnPercent, setAnnualReturnPercent] = useState(4);
  const [years, setYears] = useState(5);
  const [vestingPercent, setVestingPercent] = useState(100);

  const res = useMemo(
    () =>
      calculatePvdProjection({
        monthlySalary,
        employeePercent,
        employerPercent,
        annualReturnPercent,
        years,
        vestingPercent,
      }),
    [monthlySalary, employeePercent, employerPercent, annualReturnPercent, years, vestingPercent]
  );

  const fmt = (n: number) => n.toLocaleString("th-TH");

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="คำนวณกองทุนสำรองเลี้ยงชีพ (PVD) & สิทธิ์เงินสมทบนายจ้าง"
      description="จำลองยอดเงินสะสม เงินสมทบนายจ้าง ผลตอบแทนทบต้น และคำนวณยอดรับจริงตามเงื่อนไข Vesting % หากลาออกก่อนกำหนด"
      disclaimer="ผลตอบแทนการลงทุนในอนาคตเป็นการประมาณการเพื่อวางแผนเท่านั้น เงื่อนไข Vesting และภาษีเมื่อนำเงินออกจากกองทุนขึ้นอยู่กับข้อบังคับกองทุนของแต่ละบริษัทและอายุงาน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงินเดือน (บาท)</label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlySalary}
                onChange={(e) => setMonthlySalary(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">พนักงานสะสม (%)</label>
              <input
                type="number"
                min={2}
                max={15}
                value={employeePercent}
                onChange={(e) => setEmployeePercent(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">นายจ้างสมทบ (%)</label>
              <input
                type="number"
                min={0}
                max={15}
                value={employerPercent}
                onChange={(e) => setEmployerPercent(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#0F766E]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ระยะเวลา (ปี)</label>
              <input
                type="number"
                min={1}
                max={40}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ผลตอบแทนคาดหวัง (%/ปี)</label>
              <input
                type="number"
                min={0}
                max={15}
                step={0.5}
                value={annualReturnPercent}
                onChange={(e) => setAnnualReturnPercent(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>สิทธิ์รับเงินสมทบนายจ้าง (Vesting %)</span>
              <span className="font-bold text-[#0F766E]">{vestingPercent}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={10}
              value={vestingPercent}
              onChange={(e) => setVestingPercent(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-2">
            <div className="text-xs font-bold uppercase text-[#0F766E]">มูลค่ากองทุนรวมครบ {years} ปี</div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{fmt(res.finalBalance)} ฿</div>
            <div className="text-sm text-slate-700">
              ยอดรับจริงตามสิทธิ์ Vesting {vestingPercent}%:{" "}
              <strong className="text-[#0F766E]">{fmt(res.vestedBalance)} ฿</strong>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">เงินสะสมฝั่งเรา</div>
              <div className="mt-1 text-base font-bold text-[#1E293B]">{fmt(res.totalEmployee)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">นายจ้างสมทบ</div>
              <div className="mt-1 text-base font-bold text-[#0F766E]">{fmt(res.totalEmployer)} ฿</div>
            </div>
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <div className="text-xs text-[#B45309]">ผลตอบแทนทบต้น</div>
              <div className="mt-1 text-base font-bold text-[#B45309]">+{fmt(res.estimatedReturns)} ฿</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

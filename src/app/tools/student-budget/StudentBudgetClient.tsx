"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateStudentBudget } from "@/lib/studentWave12Calc";

export function StudentBudgetClient() {
  const [allowance, setAllowance] = useState(9000);
  const [partTimeIncome, setPartTimeIncome] = useState(1500);
  const [dormRent, setDormRent] = useState(3500);
  const [utilities, setUtilities] = useState(800);
  const [transport, setTransport] = useState(600);
  const [subscriptions, setSubscriptions] = useState(250);
  const [savingsGoal, setSavingsGoal] = useState(1000);
  const [daysInMonth, setDaysInMonth] = useState(30);

  const result = useMemo(
    () =>
      calculateStudentBudget({
        allowance,
        partTimeIncome,
        dormRent,
        utilities,
        transport,
        subscriptions,
        savingsGoal,
        daysInMonth,
      }),
    [
      allowance,
      partTimeIncome,
      dormRent,
      utilities,
      transport,
      subscriptions,
      savingsGoal,
      daysInMonth,
    ]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="วางแผนค่าขนม & ค่าหอนักศึกษารายเดือน"
      description="คำนวณงบกินอยู่ต่อวันจริงหลังหักค่าหอ ค่าน้ำไฟ ค่าเดินทาง ค่าสมาชิก และเงินเก็บออม ช่วยให้เด็กหอและนักศึกษาบริหารเงินได้พอใช้ถึงสิ้นเดือน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-5">
          <div>
            <h2 className="text-sm font-bold text-[#0F766E] mb-3">รายรับต่อเดือน (บาท)</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่าขนม / เงินจากทางบ้าน
                </label>
                <input
                  type="number"
                  min={0}
                  value={allowance}
                  onChange={(e) => setAllowance(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  รายได้พิเศษ / พาร์ทไทม์ / ทุน
                </label>
                <input
                  type="number"
                  min={0}
                  value={partTimeIncome}
                  onChange={(e) => setPartTimeIncome(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#E2E8F0] pt-4">
            <h2 className="text-sm font-bold text-[#0F766E] mb-3">รายจ่ายคงที่ & เงินเก็บ (บาท/เดือน)</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าหอพัก</label>
                <input
                  type="number"
                  min={0}
                  value={dormRent}
                  onChange={(e) => setDormRent(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าน้ำ-ค่าไฟ-เน็ต</label>
                <input
                  type="number"
                  min={0}
                  value={utilities}
                  onChange={(e) => setUtilities(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าเดินทาง / น้ำมัน</label>
                <input
                  type="number"
                  min={0}
                  value={transport}
                  onChange={(e) => setTransport(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าแอป / ซับสคริปชัน</label>
                <input
                  type="number"
                  min={0}
                  value={subscriptions}
                  onChange={(e) => setSubscriptions(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">เป้าหมายเก็บออมต่อเดือน</label>
                <input
                  type="number"
                  min={0}
                  value={savingsGoal}
                  onChange={(e) => setSavingsGoal(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#0F766E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนวันในเดือน</label>
                <input
                  type="number"
                  min={28}
                  max={31}
                  value={daysInMonth}
                  onChange={(e) => setDaysInMonth(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div
            className={`rounded-2xl border p-6 ${
              result.status === "deficit"
                ? "border-rose-200 bg-rose-50"
                : result.status === "tight"
                  ? "border-[#FDE68A] bg-[#FFFBEB]"
                  : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              งบกินใช้ได้จริงต่อวัน
            </div>
            <div className="mt-2 text-4xl font-extrabold text-[#115E59]">
              ฿{result.dailyBudget.toLocaleString("th-TH", { maximumFractionDigits: 0 })}
              <span className="text-base font-semibold text-slate-500"> / วัน</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              {result.status === "deficit"
                ? "รายจ่ายคงที่และเป้าออมเกินรายรับแล้ว ควรลดเป้าออมหรือปรับรายจ่ายคงที่ลง"
                : result.status === "tight"
                  ? "งบรายวันค่อนข้างตึง (ต่ำกว่า 150 บาท/วัน) แนะนำคุมค่ากาแฟหรือหารายได้เสริมเพิ่ม"
                  : "งบรายวันอยู่ในระดับสมดุลดี สามารถคุมค่าอาหารและเก็บออมได้ตามแผน"}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">รายรับรวมทั้งหมด</span>
              <span className="font-bold text-[#1E293B]">
                ฿{result.totalIncome.toLocaleString("th-TH")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">รายจ่ายคงที่รวม ({result.fixedRatioPercent}%)</span>
              <span className="font-bold text-slate-700">
                ฿{result.totalFixed.toLocaleString("th-TH")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">เงินออม ({result.savingsRatioPercent}%)</span>
              <span className="font-bold text-[#0F766E]">
                ฿{savingsGoal.toLocaleString("th-TH")}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E2E8F0] pt-2.5">
              <span className="font-semibold text-slate-700">เหลือใช้จ่ายรายเดือน</span>
              <span className="font-extrabold text-[#0F766E]">
                ฿{result.remainingForLiving.toLocaleString("th-TH")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

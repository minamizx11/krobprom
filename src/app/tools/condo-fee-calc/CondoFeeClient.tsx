"use client";

import { useMemo, useState } from "react";
import { Building2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateCondoFee } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function CondoFeeClient() {
  const [areaSqm, setAreaSqm] = useState(32);
  const [feePerSqm, setFeePerSqm] = useState(55);
  const [sinkingFundPerSqm, setSinkingFundPerSqm] = useState(500);
  const [prepaidMonths, setPrepaidMonths] = useState(12);

  const result = useMemo(
    () => calculateCondoFee(areaSqm, feePerSqm, sinkingFundPerSqm, prepaidMonths),
    [areaSqm, feePerSqm, sinkingFundPerSqm, prepaidMonths]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณค่าส่วนกลางคอนโด & Sinking Fund"
      description="คำนวณค่าส่วนกลางรายเดือน/รายปี และเงินกองทุนสำรอง (Sinking Fund) เพื่อเตรียมงบวันโอนกรรมสิทธิ์"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลห้องชุด & อัตราค่าส่วนกลาง
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ขนาดพื้นที่ห้องตามโฉนด (ตร.ม.)
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={areaSqm}
                onChange={(e) => setAreaSqm(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ค่าส่วนกลาง (บาท/ตร.ม./เดือน)
                </label>
                <input
                  type="number"
                  min={0}
                  step={5}
                  value={feePerSqm}
                  onChange={(e) => setFeePerSqm(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Sinking Fund (บาท/ตร.ม.)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={sinkingFundPerSqm}
                  onChange={(e) =>
                    setSinkingFundPerSqm(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                จำนวนเดือนที่เก็บล่วงหน้าวันโอน (เดือน)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[6, 12, 24].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPrepaidMonths(m)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      prepaidMonths === m
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {m} เดือน
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ยอดเตรียมจ่ายวันโอน (ส่วนกลางล่วงหน้า {prepaidMonths} เดือน + Sinking Fund)
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.transferDayTotal)} บาท
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                ค่าส่วนกลางรายเดือน
              </div>
              <div className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.monthlyFee)} ฿
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                ค่าส่วนกลางรายปี (12 เดือน)
              </div>
              <div className="mt-1 text-xl font-bold text-teal-700 dark:text-teal-400">
                {fmtBaht(result.annualFee)} ฿
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                Sinking Fund (จ่ายครั้งเดียว)
              </div>
              <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.sinkingFundTotal)} ฿
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

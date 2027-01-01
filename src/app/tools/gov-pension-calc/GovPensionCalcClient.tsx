"use client";

import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateGovPension } from "@/lib/workUniCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น กรุณาตรวจสอบยอดจริงกับหน่วยงานที่เกี่ยวข้อง";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function GovPensionCalcClient() {
  const [isGpf, setIsGpf] = useState(true);
  const [finalSalary, setFinalSalary] = useState(58000);
  const [avg60Salary, setAvg60Salary] = useState(52000);
  const [serviceYears, setServiceYears] = useState(32);
  const [extraMonths, setExtraMonths] = useState(6);

  const result = calculateGovPension(
    isGpf,
    finalSalary,
    avg60Salary,
    serviceYears,
    extraMonths
  );

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="คำนวณบำเหน็จ–บำนาญข้าราชการ & กบข."
      description="คำนวณบำนาญรายเดือน บำเหน็จก้อนเดียว และบำเหน็จตกทอด 30 เท่า ทั้งโหมดสมาชิก กบข. และบำนาญปกติ"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลอายุราชการ & เงินเดือน
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsGpf(true)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  isGpf
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                สมาชิก กบข. (สูตรเฉลี่ย 60 เดือน)
              </button>
              <button
                type="button"
                onClick={() => setIsGpf(false)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  !isGpf
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                บำนาญปกติ (เงินเดือนสุดท้าย)
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                เงินเดือนเดือนสุดท้ายก่อนเกษียณ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={finalSalary}
                onChange={(e) =>
                  setFinalSalary(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            {isGpf && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เงินเดือนเฉลี่ย 60 เดือนสุดท้าย (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={avg60Salary}
                  onChange={(e) =>
                    setAvg60Salary(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อายุราชการรวมวันทวีคูณ (ปี)
                </label>
                <input
                  type="number"
                  min={0}
                  max={60}
                  value={serviceYears}
                  onChange={(e) =>
                    setServiceYears(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เศษเดือน (0–11 เดือน)
                </label>
                <input
                  type="number"
                  min={0}
                  max={11}
                  value={extraMonths}
                  onChange={(e) =>
                    setExtraMonths(
                      Math.max(0, Math.min(11, Number(e.target.value)))
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              เงินบำนาญรายเดือนโดยประมาณ ({isGpf ? "สูตร กบข." : "สูตรปกติ"})
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.monthlyPension)} บาท / เดือน
            </div>
            <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
              เวลาราชการที่ใช้คำนวณ: {result.effectiveYears} ปี
              {result.isCappedAt70Pct && (
                <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  ชนเพดานสูงสุด 70% ของฐานเฉลี่ย 60 เดือน
                </span>
              )}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                กรณีเลือกรับบำเหน็จก้อนเดียว
              </div>
              <div className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.gratuityLumpSum)} ฿
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                (เงินเดือนสุดท้าย × เวลาราชการ)
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                บำเหน็จตกทอด (30 เท่าของบำนาญ)
              </div>
              <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.survivorGratuity30x)} ฿
              </div>
              <div className="mt-1 text-[11px] text-amber-800/80 dark:text-amber-300/80">
                ไม่รวมเงินก้อนสะสมและผลตอบแทนจากกองทุน กบข.
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

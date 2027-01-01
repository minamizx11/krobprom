"use client";

import { useMemo, useState } from "react";
import { Sunset } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateRetirement } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

export function RetirementClient() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);
  const [monthlyExpenseToday, setMonthlyExpenseToday] = useState(25000);
  const [inflationPct, setInflationPct] = useState(3);
  const [returnPct, setReturnPct] = useState(6);
  const [currentSavings, setCurrentSavings] = useState(200000);

  const result = useMemo(
    () =>
      calculateRetirement(
        currentAge,
        retireAge,
        lifeExpectancy,
        monthlyExpenseToday,
        inflationPct,
        returnPct,
        currentSavings
      ),
    [
      currentAge,
      retireAge,
      lifeExpectancy,
      monthlyExpenseToday,
      inflationPct,
      returnPct,
      currentSavings,
    ]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="วางแผนเงินเกษียณ (ปรับเงินเฟ้อ)"
      description="คำนวณค่าครองชีพในอนาคต ณ วันเกษียณ เงินก้อนเป้าหมายที่ต้องมี และยอดที่ต้องออมเพิ่มต่อเดือน"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Sunset className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ตั้งค่าแผนเกษียณของคุณ
            </h2>
          </div>

          <div className="space-y-3.5">
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อายุปัจจุบัน
                </label>
                <input
                  type="number"
                  min={15}
                  max={80}
                  value={currentAge}
                  onChange={(e) => setCurrentAge(Math.max(15, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อายุเกษียณ
                </label>
                <input
                  type="number"
                  min={30}
                  max={90}
                  value={retireAge}
                  onChange={(e) => setRetireAge(Math.max(30, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อายุขัยคาดการณ์
                </label>
                <input
                  type="number"
                  min={50}
                  max={110}
                  value={lifeExpectancy}
                  onChange={(e) =>
                    setLifeExpectancy(Math.max(50, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ค่าใช้จ่ายต่อเดือนที่อยากใช้ (มูลค่าเงินวันนี้, บาท)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={monthlyExpenseToday}
                onChange={(e) =>
                  setMonthlyExpenseToday(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                เงินออมเพื่อเกษียณที่มีอยู่แล้ววันนี้ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={10000}
                value={currentSavings}
                onChange={(e) =>
                  setCurrentSavings(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เงินเฟ้อคาดการณ์ (%/ปี)
                </label>
                <input
                  type="number"
                  min={0}
                  max={15}
                  step={0.5}
                  value={inflationPct}
                  onChange={(e) =>
                    setInflationPct(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ผลตอบแทนก่อนเกษียณ (%/ปี)
                </label>
                <input
                  type="number"
                  min={0}
                  max={25}
                  step={0.5}
                  value={returnPct}
                  onChange={(e) => setReturnPct(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              เงินก้อนที่ต้องมี ณ วันเกษียณ (อายุ {retireAge} ปี ใช้จ่าย {result.yearsInRetirement} ปี)
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.targetNestEgg)} บาท
            </div>
            <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
              ค่าใช้จ่าย {fmtBaht(monthlyExpenseToday)} บาท/เดือนในวันนี้ จะเพิ่มขึ้นเป็น{" "}
              <span className="font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.monthlyExpenseAtRetire)} บาท/เดือน
              </span>{" "}
              ในอีก {result.yearsToRetire} ปีข้างหน้า (เงินเฟ้อ {inflationPct}%/ปี)
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                เงินออมเดิมที่จะโตขึ้น ณ วันเกษียณ
              </div>
              <div className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.futureValueOfCurrentSavings)} ฿
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                ยังขาดอีก {fmtBaht(result.shortfall)} บาท
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                ยอดที่ควรออม/ลงทุนเพิ่มต่อเดือน
              </div>
              <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.requiredMonthlySaving)} ฿ / เดือน
              </div>
              <div className="mt-1 text-xs text-amber-800/80 dark:text-amber-300/80">
                ต่อเนื่อง {result.yearsToRetire} ปี ที่ผลตอบแทน {returnPct}%/ปี
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

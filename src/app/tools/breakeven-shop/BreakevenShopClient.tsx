"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Coffee } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateShopBreakeven } from "@/lib/laborLandBizCalc";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function BreakevenShopClient() {
  const [rentCost, setRentCost] = useState(18000);
  const [staffCost, setStaffCost] = useState(25000);
  const [utilityCost, setUtilityCost] = useState(7000);
  const [pricePerUnit, setPricePerUnit] = useState(75);
  const [variableCost, setVariableCost] = useState(28);

  const totalFixed = rentCost + staffCost + utilityCost;

  const result = useMemo(
    () => calculateShopBreakeven(totalFixed, pricePerUnit, variableCost),
    [totalFixed, pricePerUnit, variableCost]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณจุดคุ้มทุนร้านค้า / คาเฟ่"
      description="กรอกต้นทุนคงที่รายเดือน ราคาขาย และต้นทุนผันแปรต่อชิ้น เพื่อดูว่าต้องขายกี่ชิ้นต่อวันถึงจะคืนทุน"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Coffee className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              โครงสร้างต้นทุน & ราคาขาย
            </h2>
          </div>

          <div className="space-y-3.5">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              ต้นทุนคงที่ต่อเดือน (รวม {fmtBaht(totalFixed)} บาท)
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  ค่าเช่าร้าน (฿)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={rentCost}
                  onChange={(e) => setRentCost(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  พนักงาน (฿)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={staffCost}
                  onChange={(e) => setStaffCost(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                  น้ำ/ไฟ/อื่นๆ (฿)
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={utilityCost}
                  onChange={(e) =>
                    setUtilityCost(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ราคาขายต่อชิ้น/แก้ว (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={5}
                  value={pricePerUnit}
                  onChange={(e) =>
                    setPricePerUnit(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ต้นทุนวัตถุดิบต่อชิ้น (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={variableCost}
                  onChange={(e) =>
                    setVariableCost(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {!result.canBreakEven ? (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-700/60 dark:bg-amber-950/40">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <h3 className="text-base font-bold text-amber-900 dark:text-amber-200">
                    ราคาขายต่ำกว่าหรือเท่ากับต้นทุนผันแปร!
                  </h3>
                  <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
                    กรุณาตั้งราคาขายให้สูงกว่าต้นทุนวัตถุดิบต่อชิ้น ({fmtBaht(variableCost)} บาท)
                    มิฉะนั้นจะไม่สามารถคำนวณจุดคุ้มทุนได้
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                      ต้องขายให้ได้อย่างน้อย (ต่อเดือน)
                    </div>
                    <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
                      {result.breakevenUnitsMonthly.toLocaleString("th-TH")} ชิ้น
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                      เฉลี่ยต้องขายวันละ (30 วัน/เดือน)
                    </div>
                    <div className="mt-1 text-3xl font-bold text-amber-700 dark:text-amber-400">
                      {result.breakevenUnitsDaily.toLocaleString("th-TH")} ชิ้น / วัน
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    กำไรส่วนเกินต่อชิ้น (Contribution Margin)
                  </div>
                  <div className="mt-1 text-xl font-bold text-teal-700 dark:text-teal-400">
                    {fmtBaht(result.contributionMargin)} ฿ ({result.marginRatioPct}%)
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    ยอดขายจุดคุ้มทุนต่อเดือน
                  </div>
                  <div className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                    {fmtBaht(result.breakevenRevenueMonthly)} ฿
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

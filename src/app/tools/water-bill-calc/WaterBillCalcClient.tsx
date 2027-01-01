"use client";

import { useState } from "react";
import { Droplets } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateWaterBill } from "@/lib/workUniCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น กรุณาตรวจสอบยอดจริงกับหน่วยงานที่เกี่ยวข้อง";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function WaterBillCalcClient() {
  const [provider, setProvider] = useState<"mwa" | "pwa">("mwa");
  const [units, setUnits] = useState(25);

  const result = calculateWaterBill(units, provider);

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณค่าน้ำประปา (กปน. / กปภ.)"
      description="ประมาณการค่าน้ำประปาบ้านพักอาศัยแบบอัตราก้าวหน้าขั้นบันได รวมค่าบริการรายเดือนและ VAT 7%"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Droplets className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลการใช้น้ำประปา
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setProvider("mwa")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  provider === "mwa"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                กปน. (กทม./นนทบุรี/สมุทรปราการ)
              </button>
              <button
                type="button"
                onClick={() => setProvider("pwa")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  provider === "pwa"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                กปภ. (ต่างจังหวัด)
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                จำนวนหน่วยน้ำที่ใช้ในเดือนนี้ (ลบ.ม. / ยูนิต)
              </label>
              <input
                type="number"
                min={0}
                step={1}
                value={units}
                onChange={(e) => setUnits(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ยอดค่าน้ำประปาโดยประมาณรวม VAT 7% ({provider === "mwa" ? "กปน." : "กปภ."})
            </div>
            <div className="mt-1 font-mono text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.totalBill)} บาท
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">
                  ค่าน้ำดิบตามขั้นบันได ({units} หน่วย)
                </span>
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.waterCharge)} ฿
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">
                  ค่าบริการรายเดือนเบื้องต้น (มาตร 1/2 นิ้ว)
                </span>
                <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.serviceFee)} ฿
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">
                  ภาษีมูลค่าเพิ่ม (VAT 7%)
                </span>
                <span className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                  {fmtBaht(result.vat7)} ฿
                </span>
              </div>
              <div className="flex justify-between pt-1 font-bold">
                <span className="text-slate-900 dark:text-slate-100">รวมทั้งสิ้น</span>
                <span className="font-mono text-teal-800 dark:text-teal-300">
                  {fmtBaht(result.totalBill)} ฿
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

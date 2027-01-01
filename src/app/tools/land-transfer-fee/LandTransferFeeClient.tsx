"use client";

import { useMemo, useState } from "react";
import { ScrollText } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateLandTransferFee,
  type LandSellerType,
} from "@/lib/laborLandBizCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้นตามเกณฑ์ทั่วไป กรุณาตรวจสอบกับหน่วยงานที่เกี่ยวข้องก่อนทำธุรกรรมจริง";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function LandTransferFeeClient() {
  const [appraisedValue, setAppraisedValue] = useState(3000000);
  const [salePrice, setSalePrice] = useState(3500000);
  const [sellerType, setSellerType] = useState<LandSellerType>("individual");
  const [ownershipYears, setOwnershipYears] = useState(3);
  const [hasHouseRegOver1Year, setHasHouseRegOver1Year] = useState(false);
  const [loanAmount, setLoanAmount] = useState(2800000);

  const result = useMemo(
    () =>
      calculateLandTransferFee(
        appraisedValue,
        salePrice,
        sellerType,
        ownershipYears,
        hasHouseRegOver1Year,
        loanAmount
      ),
    [
      appraisedValue,
      salePrice,
      sellerType,
      ownershipYears,
      hasHouseRegOver1Year,
      loanAmount,
    ]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณค่าโอนบ้าน-ที่ดิน ณ กรมที่ดิน"
      description="ประมาณการค่าธรรมเนียมโอน 2%, ค่าจดจำนอง 1%, และเลือกคำนวณอากรแสตมป์ 0.5% หรือภาษีธุรกิจเฉพาะ 3.3% อัตโนมัติ"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <ScrollText className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลการซื้อขาย & โอนกรรมสิทธิ์
            </h2>
          </div>

          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ราคาประเมินกรมที่ดิน (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={100000}
                  value={appraisedValue}
                  onChange={(e) =>
                    setAppraisedValue(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ราคาซื้อขายจริง (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  step={100000}
                  value={salePrice}
                  onChange={(e) =>
                    setSalePrice(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ยอดกู้ธนาคารเพื่อจดจำนอง (บาท — ใส่ 0 หากซื้อเงินสด)
              </label>
              <input
                type="number"
                min={0}
                step={100000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ประเภทผู้ขาย
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSellerType("individual")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    sellerType === "individual"
                      ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                      : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  บุคคลธรรมดา
                </button>
                <button
                  type="button"
                  onClick={() => setSellerType("juristic")}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    sellerType === "juristic"
                      ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                      : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  นิติบุคคล / โครงการ
                </button>
              </div>
            </div>

            {sellerType === "individual" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    จำนวนปีที่ผู้ขายถือครอง (ปี)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={ownershipYears}
                    onChange={(e) =>
                      setOwnershipYears(Math.max(0, Number(e.target.value)))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={hasHouseRegOver1Year}
                    onChange={(e) => setHasHouseRegOver1Year(e.target.checked)}
                    className="h-4 w-4 accent-teal-700"
                  />
                  ผู้ขายมีชื่อในทะเบียนบ้านหลังนี้ครบ 1 ปีขึ้นไป
                </label>
              </>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ค่าใช้จ่ายวันโอนโดยประมาณรวมทั้งหมด (ไม่รวมภาษีเงินได้หัก ณ ที่จ่าย)
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.totalEstimatedFees)} บาท
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
              ฐานราคาที่ใช้คำนวณ (ค่าที่สูงกว่าระหว่างประเมินกับราคาขาย):{" "}
              <span className="font-semibold">{fmtBaht(result.taxBase)} บาท</span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              แจกแจงรายการค่าธรรมเนียมและภาษี
            </h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">
                  1. ค่าธรรมเนียมการโอน (2%)
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.transferFee)} ฿
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-300">
                  2. ค่าจดจำนอง (1% ของยอดกู้ สูงสุด 200,000 ฿)
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.mortgageFee)} ฿
                </span>
              </div>
              {result.usesSpecificBusinessTax ? (
                <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                  <span className="text-amber-800 dark:text-amber-400">
                    3. ภาษีธุรกิจเฉพาะ (3.3% — ถือครอง &lt;5 ปี / นิติบุคคล)
                  </span>
                  <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                    {fmtBaht(result.specificBusinessTax)} ฿
                  </span>
                </div>
              ) : (
                <div className="flex justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                  <span className="text-teal-800 dark:text-teal-300">
                    3. ค่าอากรแสตมป์ (0.5% — ได้รับยกเว้นภาษีธุรกิจเฉพาะ)
                  </span>
                  <span className="font-mono font-bold text-teal-700 dark:text-teal-300">
                    {fmtBaht(result.stampDuty)} ฿
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

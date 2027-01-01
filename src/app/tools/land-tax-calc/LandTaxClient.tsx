"use client";

import { useMemo, useState } from "react";
import { Landmark } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateLandTax,
  type LandPropertyType,
} from "@/lib/laborLandBizCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้นตามเกณฑ์ทั่วไป กรุณาตรวจสอบกับหน่วยงานที่เกี่ยวข้องก่อนทำธุรกรรมจริง";

const PROPERTY_TYPES: Array<{
  id: LandPropertyType;
  label: string;
  desc: string;
}> = [
  {
    id: "residence-primary",
    label: "บ้านหลังหลัก (มีชื่อในทะเบียนบ้าน)",
    desc: "บุคคลธรรมดาเป็นเจ้าของทั้งที่ดินและสิ่งปลูกสร้าง ยกเว้น 50 ล้านบาทแรก",
  },
  {
    id: "residence-other",
    label: "บ้านหลังที่ 2 / คอนโดปล่อยเช่า",
    desc: "ไม่มีชื่อในทะเบียนบ้าน อัตราเริ่มต้น 0.02% (ล้านละ 200 บาท)",
  },
  {
    id: "agriculture",
    label: "เกษตรกรรม (บุคคลธรรมดา)",
    desc: "บุคคลธรรมดาได้รับยกเว้น 50 ล้านบาทแรก ส่วนเกินเริ่มต้น 0.01%",
  },
  {
    id: "commercial",
    label: "พาณิชยกรรม / อื่นๆ",
    desc: "อาคารพาณิชย์ ร้านค้า โรงงาน อัตราเริ่มต้น 0.3% (ล้านละ 3,000 บาท)",
  },
  {
    id: "vacant",
    label: "ที่ดินรกร้างว่างเปล่า",
    desc: "ไม่ทำประโยชน์ อัตราเริ่มต้น 0.3% (และปรับเพิ่มทุก 3 ปีที่ปล่อยร้าง)",
  },
];

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function LandTaxClient() {
  const [propertyType, setPropertyType] =
    useState<LandPropertyType>("residence-other");
  const [appraisedValue, setAppraisedValue] = useState(5000000);

  const result = useMemo(
    () =>
      calculateLandTax(
        appraisedValue,
        propertyType,
        propertyType === "residence-primary"
      ),
    [appraisedValue, propertyType]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="ประมาณการภาษีที่ดินและสิ่งปลูกสร้าง"
      description="คำนวณภาษีที่ดินรายปีแบบขั้นบันไดตามประเภทการใช้ประโยชน์และราคาประเมินทุนทรัพย์"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Landmark className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลทรัพย์สิน
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ประเภทการใช้ประโยชน์
              </label>
              <div className="space-y-2">
                {PROPERTY_TYPES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPropertyType(p.id)}
                    className={`w-full rounded-xl border p-3 text-left transition ${
                      propertyType === p.id
                        ? "border-teal-600 bg-teal-50/80 dark:border-teal-500 dark:bg-teal-950/60"
                        : "border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {p.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {p.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ราคาประเมินทุนทรัพย์ (บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500000}
                value={appraisedValue}
                onChange={(e) =>
                  setAppraisedValue(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ภาษีที่ดินและสิ่งปลูกสร้างโดยประมาณต่อปี
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.annualTax)} บาท / ปี
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 border-t border-teal-200/70 pt-3 text-xs dark:border-teal-800/70">
              <div>
                <span className="text-slate-600 dark:text-slate-400">วงเงินยกเว้น</span>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.exemptAmount)} ฿
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">ฐานภาษีสุทธิ</span>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.taxableBase)} ฿
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">อัตราเฉลี่ยจริง</span>
                <div className="font-bold text-amber-700 dark:text-amber-400">
                  {result.effectiveRatePct.toFixed(4)}%
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 px-4 py-3 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:text-slate-200">
              รายละเอียดการคำนวณแบบขั้นบันได
            </div>
            {result.brackets.length === 0 ? (
              <div className="p-5 text-center text-xs text-teal-700 dark:text-teal-400">
                ได้รับยกเว้นภาษีทั้งหมด (มูลค่าประเมินไม่เกินวงเงินยกเว้น 50 ล้านบาท)
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2 font-semibold">ช่วงมูลค่า</th>
                    <th className="px-4 py-2 text-right font-semibold">ฐานที่คิดภาษี</th>
                    <th className="px-4 py-2 text-right font-semibold">อัตรา</th>
                    <th className="px-4 py-2 text-right font-semibold">ภาษี (บาท)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {result.brackets.map((b) => (
                    <tr key={b.label}>
                      <td className="px-4 py-2 text-slate-700 dark:text-slate-300">
                        {b.label}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                        {fmtBaht(b.taxableAmount)}
                      </td>
                      <td className="px-4 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                        {b.ratePct}%
                      </td>
                      <td className="px-4 py-2 text-right font-mono font-bold text-teal-800 dark:text-teal-300">
                        {fmtBaht(b.taxAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

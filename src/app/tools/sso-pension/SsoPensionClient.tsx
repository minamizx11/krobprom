"use client";

import { useMemo, useState } from "react";
import { Shield } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateSsoPension } from "@/lib/laborLandBizCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้นตามเกณฑ์ทั่วไป กรุณาตรวจสอบกับหน่วยงานที่เกี่ยวข้องก่อนทำธุรกรรมจริง";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function SsoPensionClient() {
  const [months, setMonths] = useState(240);
  const [avgSalary, setAvgSalary] = useState(15000);

  const result = useMemo(
    () => calculateSsoPension(months, avgSalary),
    [months, avgSalary]
  );

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณบำเหน็จ/บำนาญชราภาพ ประกันสังคม"
      description="คำนวณสิทธิชราภาพประกันสังคม ม.33 (ส่งน้อยกว่า 180 เดือนรับบำเหน็จก้อนเดียว / 180 เดือนขึ้นไปรับบำนาญรายเดือนตลอดชีวิต)"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลการส่งเงินสมทบ ม.33
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                จำนวนเดือนที่ส่งเงินสมทบทั้งหมด (เดือน) — {(months / 12).toFixed(1)} ปี
              </label>
              <input
                type="number"
                min={1}
                max={480}
                value={months}
                onChange={(e) => setMonths(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[120, 179, 180, 240, 300].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      months === m
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {m} เดือน ({Math.floor(m / 12)} ปี)
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                เงินเดือนเฉลี่ย 60 เดือนสุดท้าย (บาท — เพดานสูงสุด 15,000 บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={avgSalary}
                onChange={(e) => setAvgSalary(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                ฐานเงินเดือนที่ใช้คำนวณจริง:{" "}
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  {fmtBaht(result.cappedSalary)} บาท
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {result.benefitType === "pension" ? (
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                ได้รับสิทธิ: เงินบำนาญชราภาพรายเดือน (ส่งครบ 180 เดือนขึ้นไป)
              </div>
              <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
                {fmtBaht(result.monthlyPension)} บาท / เดือน
              </div>
              <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                คิดเป็นอัตรา{" "}
                <span className="font-bold text-teal-800 dark:text-teal-200">
                  {result.pensionRatePct}%
                </span>{" "}
                (ฐาน 20% + ส่วนเกิน 15 ปีอีก {result.extraYearsBeyond15} ปี × 1.5%) ของฐานเงินเดือน{" "}
                {fmtBaht(result.cappedSalary)} บาท หรือปีละ{" "}
                <span className="font-bold">{fmtBaht(result.annualPension)} บาท</span>
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                ได้รับสิทธิ: เงินบำเหน็จชราภาพ (จ่ายก้อนเดียว — ส่งไม่ถึง 180 เดือน)
              </div>
              <div className="mt-1 text-3xl font-bold text-amber-700 dark:text-amber-400">
                ประมาณ {fmtBaht(result.estimatedLumpSum)} บาท
              </div>
              <p className="mt-2 text-xs text-amber-900/80 dark:text-amber-200/80">
                ยังไม่รวมผลประโยชน์ตอบแทนรายปีที่สำนักงานประกันสังคมประกาศเพิ่มเติม
                (หากส่งครบอีก {Math.max(0, 180 - months)} เดือน จะเปลี่ยนเป็นสิทธิรับบำนาญรายเดือนตลอดชีวิต)
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <h3 className="mb-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
              เงื่อนไขการขอรับเงินชราภาพ ม.33
            </h3>
            <ul className="list-disc space-y-1 pl-4">
              <li>มีอายุครบ 55 ปีบริบูรณ์ และความเป็นผู้ประกันตนสิ้นสุดลง</li>
              <li>ส่งเงินสมทบ 1–11 เดือน: รับบำเหน็จเฉพาะส่วนของลูกจ้าง (3%)</li>
              <li>ส่งเงินสมทบ 12–179 เดือน: รับบำเหน็จส่วนลูกจ้าง + นายจ้าง (6%) พร้อมผลประโยชน์ตอบแทน</li>
              <li>ส่งเงินสมทบ 180 เดือนขึ้นไป: รับบำนาญ 20% และบวกเพิ่ม 1.5% ทุกๆ 12 เดือนที่ส่งเกิน 180 เดือน</li>
            </ul>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

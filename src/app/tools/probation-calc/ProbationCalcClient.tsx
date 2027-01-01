"use client";

import { useState } from "react";
import { CalendarCheck2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateProbationDates } from "@/lib/workUniCalc";

const THAI_MONTHS = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
];

function formatThaiBeDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return "-";
  const yBe = Number(m[1]) + 543;
  const mo = THAI_MONTHS[Number(m[2]) - 1] ?? "";
  const d = Number(m[3]);
  return `${d} ${mo} ${yBe}`;
}

export function ProbationCalcClient() {
  const [startDate, setStartDate] = useState("2027-01-04");
  const [probationDays, setProbationDays] = useState(119);

  const result = calculateProbationDates(startDate, probationDays);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณวันผ่านโปร (119 / 120 วัน) & แจ้งลาออก"
      description="กรอกวันเริ่มงานเพื่อดูวันครบกำหนดทดลองงาน 90 / 119 / 120 วัน วันครบ 1 ปี และวันแจ้งลาออกล่วงหน้า 30 วัน"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <CalendarCheck2 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลวันเริ่มงาน
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                วันแรกที่เริ่มทำงาน
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ระยะเวลาทดลองงานตามสัญญา (วัน)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[90, 119, 120].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setProbationDays(d)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      probationDays === d
                        ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                        : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {d} วัน
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {[
            {
              label: `วันครบกำหนดทดลองงาน (${probationDays} วัน)`,
              iso: result.customEndIso,
              highlight: true,
            },
            {
              label: "ครบ 90 วัน",
              iso: result.day90Iso,
              highlight: false,
            },
            {
              label: "ครบ 119 วัน (ก่อนเกณฑ์ชดเชย ม.118)",
              iso: result.day119Iso,
              highlight: false,
            },
            {
              label: "ครบ 120 วัน (เริ่มมีสิทธิค่าชดเชย 30 วัน)",
              iso: result.day120Iso,
              highlight: false,
            },
            {
              label: "ครบรอบทำงาน 1 ปี",
              iso: result.oneYearIso,
              highlight: false,
            },
            {
              label: "ควรแจ้งล่วงหน้า 30 วัน (ก่อนครบโปร)",
              iso: result.resignNotice30DaysBeforeCustomIso,
              highlight: false,
            },
          ].map((card) => (
            <div
              key={card.label}
              className={`rounded-2xl border p-4 shadow-sm ${
                card.highlight
                  ? "border-teal-300 bg-teal-50/70 dark:border-teal-700 dark:bg-teal-950/40"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {card.label}
              </div>
              <div className="mt-1 text-xl font-bold text-teal-900 dark:text-teal-100">
                {formatThaiBeDate(card.iso)}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                {card.iso || "-"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import { useState } from "react";
import { Clover } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateLuckyNumberSum } from "@/lib/teenLifestyleCalc";

export function LuckyNumberClient() {
  const [input, setInput] = useState("089-456-7891");

  const result = calculateLuckyNumberSum(input);

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="คำนวณผลรวมเบอร์โทร & ทะเบียนรถ"
      description="กรอกเบอร์โทรศัพท์หรือเลขทะเบียนรถ (มีตัวอักษรไทยปนได้) เพื่อดูผลรวม คู่เลข และคำทำนายสนุกๆ"
      clientSideNote
      disclaimer="ผลลัพธ์และคำทำนายจัดทำขึ้นเพื่อความบันเทิงและแรงบันดาลใจเท่านั้น"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Clover className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              กรอกเบอร์โทร หรือ เลขทะเบียนรถ
            </h2>
          </div>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="เช่น 081-234-5678 หรือ 1กก 4599"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold text-slate-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />

          <div className="mt-3 flex flex-wrap gap-1.5">
            {["089-456-7891", "1กก 4599", "9ขข 1688"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setInput(sample)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                ลอง: {sample}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                ผลรวมตัวเลขทั้งหมด
              </div>
              <div className="mt-1 font-mono text-4xl font-bold text-teal-900 dark:text-teal-100">
                {result.totalSum}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                ดึงเฉพาะตัวเลข: {result.digitsOnly || "-"}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                เลขรากฐาน (Digital Root)
              </div>
              <div className="mt-1 font-mono text-4xl font-bold text-amber-700 dark:text-amber-400">
                {result.digitalRoot}
              </div>
              <div className="mt-1 text-xs font-semibold text-amber-900 dark:text-amber-200">
                {result.meaningTitle}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              คำอธิบายพลังตัวเลข: {result.meaningTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {result.meaningDesc}
            </p>

            {result.pairs.length > 0 && (
              <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
                <div className="mb-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
                  คู่เลขที่เรียงติดกัน ({result.pairs.length} คู่)
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.pairs.map((p, idx) => (
                    <span
                      key={`${p}-${idx}`}
                      className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1 font-mono text-sm font-bold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

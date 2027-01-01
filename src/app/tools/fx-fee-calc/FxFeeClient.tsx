"use client";

import { useMemo, useState } from "react";
import { Globe } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateFxFee } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

interface CurrencyPreset {
  code: string;
  label: string;
  defaultRate: number;
  sampleAmount: number;
}

const CURRENCIES: CurrencyPreset[] = [
  { code: "JPY", label: "ญี่ปุ่น (JPY)", defaultRate: 0.23, sampleAmount: 100000 },
  { code: "USD", label: "สหรัฐฯ (USD)", defaultRate: 34.5, sampleAmount: 500 },
  { code: "EUR", label: "ยุโรป (EUR)", defaultRate: 37.5, sampleAmount: 500 },
  { code: "SGD", label: "สิงคโปร์ (SGD)", defaultRate: 25.8, sampleAmount: 500 },
  { code: "KRW", label: "เกาหลีใต้ (KRW)", defaultRate: 0.025, sampleAmount: 500000 },
  { code: "GBP", label: "อังกฤษ (GBP)", defaultRate: 44.0, sampleAmount: 300 },
];

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function FxFeeClient() {
  const [currency, setCurrency] = useState("JPY");
  const [foreignAmount, setForeignAmount] = useState(100000);
  const [midRate, setMidRate] = useState(0.23);
  const [cardMarkupPct, setCardMarkupPct] = useState(2.5);

  const result = useMemo(
    () => calculateFxFee(foreignAmount, midRate, cardMarkupPct),
    [foreignAmount, midRate, cardMarkupPct]
  );

  const handleSelectCurrency = (preset: CurrencyPreset) => {
    setCurrency(preset.code);
    setMidRate(preset.defaultRate);
    setForeignAmount(preset.sampleAmount);
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="เทียบเรตรูดบัตรต่างประเทศ (FX Fee)"
      description="เปรียบเทียบยอดเรียกเก็บเงินบาทจริงระหว่างบัตรเครดิตทั่วไป (+2.5% FX Markup) กับบัตร Travel Card (0%)"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Globe className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              เลือกสกุลเงิน & ยอดใช้จ่าย
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelectCurrency(c)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    currency === c.code
                      ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ยอดใช้จ่ายต่างประเทศ ({currency})
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={foreignAmount}
                onChange={(e) =>
                  setForeignAmount(Math.max(0, Number(e.target.value)))
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เรตกลาง (บาท / 1 {currency})
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.005}
                  value={midRate}
                  onChange={(e) => setMidRate(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ค่าความเสี่ยงบัตรเครดิต (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.5}
                  value={cardMarkupPct}
                  onChange={(e) =>
                    setCardMarkupPct(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                บัตร Travel Card (FX Markup 0%)
              </div>
              <div className="mt-2 text-2xl font-bold text-teal-900 dark:text-teal-100">
                {fmtBaht(result.travelCardThb)} ฿
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                เรตสุทธิ: {midRate} บาท / {currency}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                บัตรเครดิตทั่วไป (+{cardMarkupPct}% FX Fee)
              </div>
              <div className="mt-2 text-2xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.creditCardThb)} ฿
              </div>
              <div className="mt-1 text-xs text-amber-900/80 dark:text-amber-200/80">
                เรตจริงหลังบวกค่าความเสี่ยง: {result.effectiveCardRate} บาท / {currency}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              ค่าธรรมเนียมอัตราแลกเปลี่ยนที่ประหยัดได้เมื่อใช้ Travel Card
            </div>
            <div className="mt-1 text-2xl font-bold text-teal-700 dark:text-teal-400">
              ประหยัด {fmtBaht(result.fxFeeThb)} บาท
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
              ทิปส์: หากเครื่องรูดบัตรถามว่าจะจ่ายเป็นสกุลเงินบาท (DCC) หรือสกุลเงินท้องถิ่น ({currency}) ให้เลือกจ่ายเป็น{" "}
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                สกุลเงินท้องถิ่น ({currency})
              </span>{" "}
              เสมอเพื่อหลีกเลี่ยงเรตแฝงที่แพงกว่า
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

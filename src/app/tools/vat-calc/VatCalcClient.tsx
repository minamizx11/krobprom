"use client";

import { useState } from "react";
import { Copy, Receipt } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateVat7 } from "@/lib/workUniCalc";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function VatCalcClient() {
  const { showToast } = useToast();
  const [mode, setMode] = useState<"extract-vat" | "add-vat">("extract-vat");
  const [amount, setAmount] = useState(10700);
  const [vatRate, setVatRate] = useState(7);

  const result = calculateVat7(amount, mode, vatRate);

  const handleCopy = async () => {
    const text = `ราคาก่อน VAT: ${fmtBaht(result.priceBeforeVat)} บาท\nVAT ${vatRate}%: ${fmtBaht(result.vatAmount)} บาท\nยอดรวมสุทธิ: ${fmtBaht(result.totalWithVat)} บาท`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกสรุปยอด VAT แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณถอด VAT / บวก VAT 7%"
      description="สลับโหมดถอด VAT ออกจากยอดรวม หรือบวก VAT 7% เพิ่มจากราคาก่อนภาษี พร้อมคัดลอกสรุปได้ทันที"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Receipt className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              กรอกจำนวนเงิน
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode("extract-vat")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  mode === "extract-vat"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                ถอด VAT (ยอดรวม VAT แล้ว)
              </button>
              <button
                type="button"
                onClick={() => setMode("add-vat")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  mode === "add-vat"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                บวก VAT (ราคาก่อน VAT)
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {mode === "extract-vat"
                  ? "ยอดเงินรวม VAT แล้ว (บาท)"
                  : "ราคาก่อน VAT (บาท)"}
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={amount}
                onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                อัตราภาษีมูลค่าเพิ่ม (%)
              </label>
              <input
                type="number"
                min={0}
                max={30}
                step={1}
                value={vatRate}
                onChange={(e) => setVatRate(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                สรุปยอดภาษีมูลค่าเพิ่ม (VAT {vatRate}%)
              </span>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกสรุป
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-3.5 shadow-sm dark:bg-slate-900">
                <div className="text-[11px] text-slate-500">ราคาก่อน VAT</div>
                <div className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.priceBeforeVat)} ฿
                </div>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-sm dark:bg-slate-900">
                <div className="text-[11px] text-amber-700 dark:text-amber-400">
                  ภาษีมูลค่าเพิ่ม ({vatRate}%)
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-amber-700 dark:text-amber-400">
                  {fmtBaht(result.vatAmount)} ฿
                </div>
              </div>
              <div className="rounded-xl bg-white p-3.5 shadow-sm dark:bg-slate-900">
                <div className="text-[11px] text-teal-700 dark:text-teal-400">
                  ยอดรวมสุทธิ
                </div>
                <div className="mt-1 font-mono text-lg font-bold text-teal-800 dark:text-teal-300">
                  {fmtBaht(result.totalWithVat)} ฿
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

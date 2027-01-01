"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateDividend } from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function DividendClient() {
  const [shares, setShares] = useState(10000);
  const [avgPrice, setAvgPrice] = useState(25);
  const [dps, setDps] = useState(1.25);
  const [whtPct, setWhtPct] = useState(10);
  const [corpTaxPct, setCorpTaxPct] = useState(20);

  const result = useMemo(
    () => calculateDividend(shares, avgPrice, dps, whtPct, corpTaxPct),
    [shares, avgPrice, dps, whtPct, corpTaxPct]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณเงินปันผลหุ้น & เครดิตภาษี"
      description="ดูยอดปันผลรับจริงหลังหัก ณ ที่จ่าย 10%, Dividend Yield (%) และประมาณการเครดิตภาษีเงินปันผลตามมาตรา 47 ทวิ"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลหุ้น & เงินปันผล
            </h2>
          </div>

          <div className="space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                จำนวนหุ้นที่ถือ (หุ้น)
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={shares}
                onChange={(e) => setShares(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ราคาต้นทุนเฉลี่ย (บาท/หุ้น)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.25}
                  value={avgPrice}
                  onChange={(e) => setAvgPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ปันผลต่อหุ้น (บาท/หุ้น)
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.05}
                  value={dps}
                  onChange={(e) => setDps(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ภาษีหัก ณ ที่จ่าย (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={35}
                  step={1}
                  value={whtPct}
                  onChange={(e) => setWhtPct(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  อัตราภาษีนิติบุคคลบริษัท (%)
                </label>
                <select
                  value={corpTaxPct}
                  onChange={(e) => setCorpTaxPct(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value={20}>20% (อัตราปกติ — เครดิต 20/80)</option>
                  <option value={10}>10% (เครดิต 10/90)</option>
                  <option value={0}>0% (BOI / ไม่ได้รับเครดิตภาษี)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              เงินปันผลรับสุทธิเข้าบัญชี (หลังหัก ณ ที่จ่าย {whtPct}%)
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.netDividend)} บาท
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 border-t border-teal-200/70 pt-3 text-xs dark:border-teal-800/70">
              <div>
                <span className="text-slate-600 dark:text-slate-400">มูลค่าต้นทุน</span>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.totalCost)} ฿
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">ปันผลก่อนหักภาษี</span>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.grossDividend)} ฿
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">ภาษีถูกหัก ({whtPct}%)</span>
                <div className="font-bold text-amber-700 dark:text-amber-400">
                  -{fmtBaht(result.whtAmount)} ฿
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                อัตราเงินปันผลตอบแทน (Dividend Yield)
              </div>
              <div className="mt-1 text-xl font-bold text-teal-700 dark:text-teal-400">
                {result.grossYieldPct.toFixed(2)}%{" "}
                <span className="text-xs font-normal text-slate-500">
                  (สุทธิ {result.netYieldPct.toFixed(2)}%)
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                ประมาณการเครดิตภาษีเงินปันผล ({corpTaxPct}%)
              </div>
              <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                +{fmtBaht(result.taxCredit)} ฿
              </div>
              <div className="mt-1 text-[11px] text-amber-800/80 dark:text-amber-300/80">
                ยอดเงินได้รวมเครดิตภาษีเพื่อยื่น ภ.ง.ด.90: {fmtBaht(result.assessableIncomeWithCredit)} ฿
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

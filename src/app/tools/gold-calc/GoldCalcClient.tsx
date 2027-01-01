"use client";

import { useMemo, useState } from "react";
import { Coins } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateGoldPrice,
  convertToGoldBaht,
  type GoldType,
  type GoldUnit,
} from "@/lib/financeProCalc";

const DISCLAIMER =
  "ผลลัพธ์เป็นการคำนวณประมาณการเบื้องต้น ไม่ใช่คำแนะนำการลงทุนหรือภาษี";

function fmtBaht(n: number): string {
  return n.toLocaleString("th-TH", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function GoldCalcClient() {
  const [goldType, setGoldType] = useState<GoldType>("ornament");
  const [unit, setUnit] = useState<GoldUnit>("baht");
  const [weight, setWeight] = useState(1);
  const [sellPrice, setSellPrice] = useState(44000);
  const [buybackPrice, setBuybackPrice] = useState(43100);
  const [makingFee, setMakingFee] = useState(800);

  const weightInBaht = useMemo(
    () => convertToGoldBaht(weight, unit, goldType),
    [weight, unit, goldType]
  );

  const result = useMemo(
    () => calculateGoldPrice(weightInBaht, sellPrice, buybackPrice, makingFee),
    [weightInBaht, sellPrice, buybackPrice, makingFee]
  );

  const handleSwitchType = (nextType: GoldType) => {
    setGoldType(nextType);
    if (nextType === "bullion") {
      setMakingFee(0);
      setBuybackPrice(Math.max(0, sellPrice - 100));
    } else {
      setMakingFee(800);
      setBuybackPrice(Math.max(0, sellPrice - 900));
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณราคาทองคำไทย & ค่ากำเหน็จ"
      description="รองรับทองคำแท่ง (15.244 กรัม) และทองรูปพรรณ (15.16 กรัม) แปลงหน่วยบาท/สลึง/กรัม พร้อมหาจุดคุ้มทุนขายคืน"
      clientSideNote
      disclaimer={DISCLAIMER}
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Coins className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              ข้อมูลน้ำหนัก & ราคาทองวันนี้
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSwitchType("ornament")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  goldType === "ornament"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                ทองรูปพรรณ (15.16 กรัม/บาท)
              </button>
              <button
                type="button"
                onClick={() => handleSwitchType("bullion")}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  goldType === "bullion"
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                ทองคำแท่ง (15.244 กรัม/บาท)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  น้ำหนักที่ต้องการซื้อ
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.25}
                  value={weight}
                  onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  หน่วยน้ำหนัก
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as GoldUnit)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="baht">บาททอง</option>
                  <option value="salung">สลึง (4 สลึง = 1 บาท)</option>
                  <option value="gram">กรัม</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ราคาขายออก (บาท/บาททอง)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ราคารับซื้อคืน (บาท/บาททอง)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50}
                  value={buybackPrice}
                  onChange={(e) =>
                    setBuybackPrice(Math.max(0, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ค่ากำเหน็จ / ค่าบล็อก (บาทต่อ 1 บาททอง)
              </label>
              <input
                type="number"
                min={0}
                step={100}
                value={makingFee}
                onChange={(e) => setMakingFee(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              ยอดเงินที่ต้องจ่ายทั้งหมด (รวมค่ากำเหน็จ)
            </div>
            <div className="mt-1 text-3xl font-bold text-teal-900 dark:text-teal-100">
              {fmtBaht(result.totalBuyCost)} บาท
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3 border-t border-teal-200/70 pt-3 text-xs dark:border-teal-800/70">
              <div>
                <span className="text-slate-600 dark:text-slate-400">น้ำหนักเทียบเท่า</span>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {result.weightInBaht} บาท (
                  {goldType === "bullion"
                    ? result.weightInGramsBullion
                    : result.weightInGramsOrnament}{" "}
                  กรัม)
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">มูลค่าเนื้อทอง</span>
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  {fmtBaht(result.goldValue)} ฿
                </div>
              </div>
              <div>
                <span className="text-slate-600 dark:text-slate-400">ค่ากำเหน็จรวม</span>
                <div className="font-bold text-amber-700 dark:text-amber-400">
                  {fmtBaht(result.totalMakingFee)} ฿
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                มูลค่าหากขายคืนทันทีวันนี้
              </div>
              <div className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {fmtBaht(result.currentBuybackValue)} ฿
              </div>
              <div className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                ส่วนต่างซื้อ-ขาย + กำเหน็จ: -{fmtBaht(result.immediateSpreadLoss)} ฿
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                จุดคุ้มทุนเมื่อขายคืน (ราคารับซื้อคืนต้องแตะ)
              </div>
              <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {fmtBaht(result.breakEvenBuybackPerBaht)} ฿ / บาททอง
              </div>
              <div className="mt-1 text-xs text-amber-800/80 dark:text-amber-300/80">
                ราคาทองต้องขึ้นอีกอย่างน้อย +{fmtBaht(result.requiredRisePerBaht)} ฿
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

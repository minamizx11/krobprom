"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { compareDebtStrategies, type DebtItem } from "@/lib/workWave20Calc";

const INITIAL_DEBTS: DebtItem[] = [
  { id: "d1", name: "บัตรเครดิตใบที่ 1", balance: 35000, annualRatePercent: 16, minPayment: 2000 },
  { id: "d2", name: "สินเชื่อเงินสด", balance: 60000, annualRatePercent: 25, minPayment: 3000 },
  { id: "d3", name: "ผ่อนของ 0% / สินเชื่อส่วนบุคคล", balance: 20000, annualRatePercent: 12, minPayment: 1500 },
];

export function DebtSnowballAvalancheClient() {
  const [debts, setDebts] = useState<DebtItem[]>(INITIAL_DEBTS);
  const [extraMonthlyPayment, setExtraMonthlyPayment] = useState(4000);

  const cmp = useMemo(
    () => compareDebtStrategies(debts, extraMonthlyPayment),
    [debts, extraMonthlyPayment]
  );

  const addDebt = () => {
    setDebts((p) => [
      ...p,
      { id: `${Date.now()}`, name: `หนี้ก้อนที่ ${p.length + 1}`, balance: 15000, annualRatePercent: 18, minPayment: 1000 },
    ]);
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="วางแผนปิดหนี้หลายก้อน (Snowball vs Avalanche)"
      description="เปรียบเทียบวิธีโปะหนี้ก้อนเล็กสุดก่อน (Snowball — สร้างกำลังใจไว) กับดอกเบี้ยสูงสุดก่อน (Avalanche — ประหยัดดอกเบี้ยสุด)"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="w-full sm:w-64">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                งบโปะหนี้เพิ่มต่อเดือน (นอกเหนือจากขั้นต่ำ - บาท)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={extraMonthlyPayment}
                onChange={(e) => setExtraMonthlyPayment(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
            <button
              type="button"
              onClick={addDebt}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มก้อนหนี้
            </button>
          </div>

          <div className="space-y-2.5">
            {debts.map((d) => (
              <div
                key={d.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="col-span-12 sm:col-span-4">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ชื่อหนี้</label>
                  <input
                    type="text"
                    value={d.name}
                    onChange={(e) =>
                      setDebts((p) => p.map((x) => (x.id === d.id ? { ...x, name: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#1E293B]"
                  />
                </div>
                <div className="col-span-4 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ยอดคงเหลือ (บ.)</label>
                  <input
                    type="number"
                    min={0}
                    value={d.balance}
                    onChange={(e) =>
                      setDebts((p) =>
                        p.map((x) => (x.id === d.id ? { ...x, balance: Math.max(0, Number(e.target.value) || 0) } : x))
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold"
                  />
                </div>
                <div className="col-span-3 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ดอกเบี้ย %/ปี</label>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    step={0.5}
                    value={d.annualRatePercent}
                    onChange={(e) =>
                      setDebts((p) =>
                        p.map((x) =>
                          x.id === d.id ? { ...x, annualRatePercent: Math.max(0, Number(e.target.value) || 0) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold"
                  />
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ขั้นต่ำ/เดือน</label>
                  <input
                    type="number"
                    min={100}
                    value={d.minPayment}
                    onChange={(e) =>
                      setDebts((p) =>
                        p.map((x) =>
                          x.id === d.id ? { ...x, minPayment: Math.max(100, Number(e.target.value) || 100) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold"
                  />
                </div>
                <div className="col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setDebts((p) => p.filter((x) => x.id !== d.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="ลบหนี้"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0F766E] flex items-center gap-1.5">
                <Calculator className="h-4 w-4" />
                Avalanche (ปิดดอกเบี้ยสูงสุดก่อน)
              </h2>
              <span className="rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[11px] font-bold text-white">
                ประหยัดดอกเบี้ยกว่า ฿{cmp.interestSavedByAvalanche.toLocaleString("th-TH")}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-3 border border-[#99F6E4]">
                <p className="text-[11px] text-slate-500">หมดหนี้ภายใน</p>
                <p className="text-xl font-extrabold text-[#0F766E]">{cmp.avalanche.months} เดือน</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-[#99F6E4]">
                <p className="text-[11px] text-slate-500">ดอกเบี้ยรวม</p>
                <p className="text-xl font-extrabold text-[#1E293B]">
                  ฿{cmp.avalanche.totalInterest.toLocaleString("th-TH")}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              <strong>ลำดับปิดหนี้:</strong> {cmp.avalanche.payoffOrder.join(" → ") || "-"}
            </p>
          </div>

          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-3">
            <h2 className="text-sm font-bold text-[#B45309]">Snowball (ปิดยอดเล็กสุดก่อน)</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-3 border border-[#FDE68A]">
                <p className="text-[11px] text-slate-500">หมดหนี้ภายใน</p>
                <p className="text-xl font-extrabold text-[#B45309]">{cmp.snowball.months} เดือน</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-[#FDE68A]">
                <p className="text-[11px] text-slate-500">ดอกเบี้ยรวม</p>
                <p className="text-xl font-extrabold text-[#1E293B]">
                  ฿{cmp.snowball.totalInterest.toLocaleString("th-TH")}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              <strong>ลำดับปิดหนี้:</strong> {cmp.snowball.payoffOrder.join(" → ") || "-"}
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

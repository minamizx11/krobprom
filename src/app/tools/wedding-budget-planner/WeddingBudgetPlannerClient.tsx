"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, Trash2, Wallet } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { summarizeBudgetPlan, type BudgetCategoryItem } from "@/lib/workWave21Calc";

const INITIAL_ITEMS: BudgetCategoryItem[] = [
  { id: "w1", name: "สถานที่จัดงาน & อาหาร/โต๊ะจีน", planned: 180000, actual: 185000 },
  { id: "w2", name: "ชุดเจ้าบ่าว-เจ้าสาว & แต่งหน้าทำผม", planned: 45000, actual: 42000 },
  { id: "w3", name: "ช่างภาพนิ่ง / วิดีโอ / พรีเวดดิ้ง", planned: 35000, actual: 35000 },
  { id: "w4", name: "ตกแต่งสถานที่ ดอกไม้ & แบ็กดรอป", planned: 40000, actual: 38000 },
  { id: "w5", name: "การ์ดเชิญ ของชำร่วย & พิธีเช้า", planned: 25000, actual: 22000 },
];

export function WeddingBudgetPlannerClient() {
  const { showToast } = useToast();
  const [totalBudget, setTotalBudget] = useState(350000);
  const [items, setItems] = useState<BudgetCategoryItem[]>(INITIAL_ITEMS);

  const summary = useMemo(() => summarizeBudgetPlan(totalBudget, items), [totalBudget, items]);
  const overBudget = summary.remainingFromBudget < 0;

  const addItem = () => {
    setItems((p) => [...p, { id: `${Date.now()}`, name: `หมวดที่ ${p.length + 1}`, planned: 10000, actual: 0 }]);
  };

  const handleCopy = async () => {
    const lines = [
      "💍 สรุปงบประมาณงานแต่งงาน",
      `• งบตั้งต้นทั้งหมด: ฿${totalBudget.toLocaleString("th-TH")}`,
      `• ยอดจ่ายจริงสะสม: ฿${summary.totalActual.toLocaleString("th-TH")}`,
      `• คงเหลือจากงบ: ฿${summary.remainingFromBudget.toLocaleString("th-TH")}`,
      ``,
      ...items.map(
        (i) => `• ${i.name}: ตั้งงบ ฿${i.planned.toLocaleString("th-TH")} | จ่ายจริง ฿${i.actual.toLocaleString("th-TH")}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปงบแต่งงานแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="วางแผนงบแต่งงาน & คุมค่าใช้จ่าย (Wedding Budget)"
      description="แยกหมวดค่าใช้จ่ายงานแต่งงาน เทียบงบประมาณที่ตั้งไว้กับยอดจ่ายจริง พร้อมแจ้งเตือนหากยอดรวมเกินงบ"
    >
      <div className="space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <label className="block text-xs font-semibold text-slate-500 mb-1">งบแต่งงานทั้งหมดที่ตั้งไว้ (บาท)</label>
            <input
              type="number"
              min={0}
              step={10000}
              value={totalBudget}
              onChange={(e) => setTotalBudget(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-1.5 text-lg font-extrabold text-[#1E293B]"
            />
          </div>
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
            <p className="text-xs font-semibold text-slate-600 flex items-center gap-1">
              <Wallet className="h-3.5 w-3.5 text-[#0F766E]" />
              ยอดจ่ายจริงรวม
            </p>
            <p className="text-2xl font-extrabold text-[#0F766E] mt-1">
              ฿{summary.totalActual.toLocaleString("th-TH")}
            </p>
            <p className="text-[11px] text-slate-500">
              ยอดวางแผนรวม: ฿{summary.totalPlanned.toLocaleString("th-TH")}
            </p>
          </div>
          <div
            className={`rounded-2xl border p-4 ${
              overBudget ? "border-rose-200 bg-rose-50" : "border-[#E2E8F0] bg-white"
            }`}
          >
            <p className="text-xs font-semibold text-slate-600">
              {overBudget ? "เกินงบประมาณไป" : "งบคงเหลือ"}
            </p>
            <p className={`text-2xl font-extrabold mt-1 ${overBudget ? "text-rose-600" : "text-[#1E293B]"}`}>
              ฿{Math.abs(summary.remainingFromBudget).toLocaleString("th-TH")}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600">หมวดค่าใช้จ่าย ({items.length} หมวด)</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มหมวด
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกสรุปงบ
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
              >
                <div className="col-span-12 sm:col-span-5">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">รายการหมวด</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === item.id ? { ...x, name: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">งบที่ตั้ง (บาท)</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={item.planned}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x) =>
                          x.id === item.id ? { ...x, planned: Math.max(0, Number(e.target.value) || 0) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-bold"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">จ่ายจริง (บาท)</label>
                  <input
                    type="number"
                    min={0}
                    step={1000}
                    value={item.actual}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x) =>
                          x.id === item.id ? { ...x, actual: Math.max(0, Number(e.target.value) || 0) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F766E]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setItems((p) => p.filter((x) => x.id !== item.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="ลบหมวด"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

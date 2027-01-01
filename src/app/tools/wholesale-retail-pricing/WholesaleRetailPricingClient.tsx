"use client";

import React, { useMemo, useState } from "react";
import { Copy, Layers, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateTierPricing } from "@/lib/workWave19Calc";

interface TierInput {
  id: string;
  label: string;
  minQty: number;
  discountPercent: number;
}

const INITIAL_TIERS: TierInput[] = [
  { id: "t1", label: "ราคาปลีก", minQty: 1, discountPercent: 0 },
  { id: "t2", label: "เรตส่งเล็ก (6 ชิ้น)", minQty: 6, discountPercent: 15 },
  { id: "t3", label: "เรตส่งกลาง (12 ชิ้น)", minQty: 12, discountPercent: 25 },
  { id: "t4", label: "เรตตัวแทนใหญ่ (50 ชิ้น)", minQty: 50, discountPercent: 35 },
];

export function WholesaleRetailPricingClient() {
  const { showToast } = useToast();
  const [productName, setProductName] = useState("สินค้าแบรนด์ของคุณ");
  const [unitCost, setUnitCost] = useState(120);
  const [retailPrice, setRetailPrice] = useState(290);
  const [tiers, setTiers] = useState<TierInput[]>(INITIAL_TIERS);

  const rows = useMemo(
    () => calculateTierPricing({ unitCost, retailPrice, tiers }),
    [unitCost, retailPrice, tiers]
  );

  const addTier = () => {
    setTiers((p) => [
      ...p,
      { id: `${Date.now()}`, label: `เรตส่งใหม่ (${p.length + 1})`, minQty: 100, discountPercent: 40 },
    ]);
  };

  const handleCopy = async () => {
    const lines = [
      `📦 ตารางราคาปลีก-ส่ง: ${productName}`,
      ...rows.map(
        (r) =>
          `• ${r.label} (ขั้นต่ำ ${r.minQty} ชิ้น): ฿${r.unitPrice.toLocaleString("th-TH")}/ชิ้น (ลด ${r.discountPercent}%)`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกตารางเรตราคาส่งแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="ตั้งราคาขายส่ง-ขายปลีกแบบขั้นบันได (Tier Pricing)"
      description="ออกแบบตารางเรตราคาส่งสำหรับตัวแทนจำหน่าย พร้อมคำนวณกำไรต่อชิ้นและ % Margin ทุกขั้นเพื่อป้องกันการตั้งราคาต่ำกว่าทุน"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อสินค้า</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ต้นทุนจริงต่อชิ้น (บาท)</label>
              <input
                type="number"
                min={0}
                value={unitCost}
                onChange={(e) => setUnitCost(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาขายปลีกตั้งต้น (บาท)</label>
              <input
                type="number"
                min={0}
                value={retailPrice}
                onChange={(e) => setRetailPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-xs font-bold text-slate-600">ขั้นบันไดราคา ({tiers.length} เรต)</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addTier}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มเรตส่ง
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกเรตส่งให้ลูกค้า
              </button>
            </div>
          </div>

          <div className="space-y-2">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
              >
                <div className="col-span-12 sm:col-span-5">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ชื่อเรต</label>
                  <input
                    type="text"
                    value={tier.label}
                    onChange={(e) =>
                      setTiers((p) => p.map((x) => (x.id === tier.id ? { ...x, label: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#1E293B]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ขั้นต่ำ (ชิ้น)</label>
                  <input
                    type="number"
                    min={1}
                    value={tier.minQty}
                    onChange={(e) =>
                      setTiers((p) =>
                        p.map((x) => (x.id === tier.id ? { ...x, minQty: Math.max(1, Number(e.target.value) || 1) } : x))
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E293B]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ส่วนลดจากปลีก (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={90}
                    value={tier.discountPercent}
                    onChange={(e) =>
                      setTiers((p) =>
                        p.map((x) =>
                          x.id === tier.id
                            ? { ...x, discountPercent: Math.max(0, Math.min(90, Number(e.target.value) || 0)) }
                            : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E293B]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setTiers((p) => p.filter((x) => x.id !== tier.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="ลบเรต"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#99F6E4] bg-white p-5 shadow-xs overflow-x-auto">
          <div className="flex items-center gap-2 text-[#0F766E] mb-3">
            <Layers className="h-4 w-4" />
            <h2 className="text-sm font-bold">ตารางวิเคราะห์กำไรทุกขั้นบันได</h2>
          </div>
          <table className="w-full text-sm border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-[#F0FDFA] text-[#0F766E] border-y border-[#99F6E4] text-xs">
                <th className="py-2.5 px-3 text-left">ระดับราคา</th>
                <th className="py-2.5 px-3 text-right">ขั้นต่ำ</th>
                <th className="py-2.5 px-3 text-right">ส่วนลด</th>
                <th className="py-2.5 px-3 text-right">ราคาขาย/ชิ้น</th>
                <th className="py-2.5 px-3 text-right">กำไร/ชิ้น</th>
                <th className="py-2.5 px-3 text-right">Margin</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => {
                const loss = r.profitPerUnit < 0;
                return (
                  <tr key={idx} className="border-b border-slate-100">
                    <td className="py-2.5 px-3 font-semibold text-[#1E293B]">{r.label}</td>
                    <td className="py-2.5 px-3 text-right">{r.minQty} ชิ้น</td>
                    <td className="py-2.5 px-3 text-right">{r.discountPercent}%</td>
                    <td className="py-2.5 px-3 text-right font-bold text-[#1E293B]">
                      ฿{r.unitPrice.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right font-bold ${
                        loss ? "text-rose-600" : "text-[#0F766E]"
                      }`}
                    >
                      ฿{r.profitPerUnit.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right font-bold ${
                        loss ? "text-rose-600" : "text-slate-700"
                      }`}
                    >
                      {r.marginPercent}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Store, TrendingUp, AlertTriangle } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateEcommerceMargin } from "@/lib/businessCalc";

const PLATFORM_PRESETS = [
  { id: "shopee", label: "Shopee (~11%)", fee: "11" },
  { id: "lazada", label: "Lazada (~10%)", fee: "10" },
  { id: "tiktok", label: "TikTok Shop (~12%)", fee: "12" },
  { id: "custom", label: "กำหนดเอง (0%)", fee: "0" },
];

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function EcommerceMarginClient() {
  const [sellingPrice, setSellingPrice] = useState<string>("399");
  const [productCost, setProductCost] = useState<string>("160");
  const [packagingCost, setPackagingCost] = useState<string>("15");
  const [sellerShippingCost, setSellerShippingCost] = useState<string>("0");
  const [adCostPerOrder, setAdCostPerOrder] = useState<string>("40");
  const [platformFeePct, setPlatformFeePct] = useState<string>("11");
  const [affiliatePct, setAffiliatePct] = useState<string>("5");

  const res = useMemo(
    () =>
      calculateEcommerceMargin({
        sellingPrice: Number(sellingPrice) || 0,
        productCost: Number(productCost) || 0,
        packagingCost: Number(packagingCost) || 0,
        sellerShippingCost: Number(sellerShippingCost) || 0,
        adCostPerOrder: Number(adCostPerOrder) || 0,
        platformFeePct: Number(platformFeePct) || 0,
        affiliatePct: Number(affiliatePct) || 0,
      }),
    [
      sellingPrice,
      productCost,
      packagingCost,
      sellerShippingCost,
      adCostPerOrder,
      platformFeePct,
      affiliatePct,
    ]
  );

  const isLoss = res.netProfit < 0;
  const costBarPct =
    res.sellingPrice > 0
      ? Math.min(100, Math.round((res.totalCost / res.sellingPrice) * 100))
      : 100;

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณกำไรขายของออนไลน์ & จุดคุ้มทุน"
      description="จำลองต้นทุนจริงต่อออเดอร์บน Shopee, Lazada, TikTok Shop หรือขายเอง เพื่อคำนวณกำไรสุทธิ Margin % ROI % และราคาขายขั้นต่ำที่ไม่ขาดทุน (Break-even)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Store className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ราคาขายและต้นทุนต่อชิ้น
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PLATFORM_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatformFeePct(p.fee)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                    platformFeePct === p.fee
                      ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ราคาขายหน้าร้าน (บาท)
              </label>
              <input
                type="number"
                min={0}
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#0F766E]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ต้นทุนสินค้า (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  value={productCost}
                  onChange={(e) => setProductCost(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่ากล่อง/แพ็กเกจ (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  value={packagingCost}
                  onChange={(e) => setPackagingCost(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่าส่งที่ร้านออกให้ (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  value={sellerShippingCost}
                  onChange={(e) => setSellerShippingCost(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่าโฆษณา / ออเดอร์ (บาท)
                </label>
                <input
                  type="number"
                  min={0}
                  value={adCostPerOrder}
                  onChange={(e) => setAdCostPerOrder(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่าธรรมเนียมแพลตฟอร์ม (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={99}
                  step={0.5}
                  value={platformFeePct}
                  onChange={(e) => setPlatformFeePct(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ค่าคอม Affiliate (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={99}
                  step={0.5}
                  value={affiliatePct}
                  onChange={(e) => setAffiliatePct(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Profit & Break-even */}
        <div className="lg:col-span-7 space-y-5">
          <div
            className={`rounded-2xl border p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 ${
              isLoss
                ? "border-[#FDE68A] bg-[#FFFBEB]"
                : "border-[#99F6E4] bg-[#F0FDFA]"
            }`}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isLoss ? "ขาดทุนสุทธิต่อชิ้น!" : "กำไรสุทธิต่อชิ้น"}
              </p>
              <p
                className={`mt-1 text-3xl font-bold ${
                  isLoss ? "text-[#B45309]" : "text-[#0F766E]"
                }`}
              >
                {fmt(res.netProfit)} บาท
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Net Margin: <strong>{res.marginPct.toFixed(1)}%</strong> • ROI:{" "}
                <strong>{res.roiPct.toFixed(1)}%</strong>
              </p>
            </div>
            {isLoss ? (
              <AlertTriangle className="h-10 w-10 text-[#D97706]" />
            ) : (
              <TrendingUp className="h-10 w-10 text-[#0F766E]" />
            )}
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs sm:text-sm">
              <span className="font-bold text-amber-950">
                ราคาขายขั้นต่ำจุดคุ้มทุน (Break-even)
              </span>
              <span className="text-base font-bold text-[#B45309]">
                {res.breakEvenPrice !== null
                  ? `${fmt(res.breakEvenPrice)} บาท`
                  : "ไม่สามารถคุ้มทุนได้ (ค่าธรรมเนียม ≥ 100%)"}
              </span>
            </div>

            {/* Cost vs Profit Bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
                <span>สัดส่วนต้นทุนรวมต่อราคาขาย</span>
                <span>{costBarPct}%</span>
              </div>
              <div className="h-7 w-full overflow-hidden rounded-xl bg-slate-100 flex">
                <div
                  className="bg-slate-600 h-full flex items-center justify-center text-[11px] font-bold text-white"
                  style={{ width: `${costBarPct}%` }}
                >
                  ต้นทุน {costBarPct}%
                </div>
                {!isLoss && 100 - costBarPct > 0 && (
                  <div
                    className="bg-[#0F766E] h-full flex items-center justify-center text-[11px] font-bold text-white"
                    style={{ width: `${100 - costBarPct}%` }}
                  >
                    กำไร {100 - costBarPct}%
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2 text-xs sm:text-sm border-t border-[#E2E8F0] pt-3">
              <div className="flex justify-between text-slate-600">
                <span>ต้นทุนคงที่ (สินค้า + แพ็ก + ส่ง + แอด)</span>
                <span className="font-semibold text-[#1E293B]">
                  {fmt(res.fixedCosts)} บาท
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ค่าธรรมเนียมแพลตฟอร์ม ({platformFeePct}%)</span>
                <span className="font-semibold text-[#B45309]">
                  {fmt(res.platformFeeBaht)} บาท
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>ค่าคอม Affiliate ({affiliatePct}%)</span>
                <span className="font-semibold text-[#B45309]">
                  {fmt(res.affiliateFeeBaht)} บาท
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 font-bold text-[#1E293B]">
                <span>ต้นทุนรวมทั้งหมดต่อชิ้น</span>
                <span>{fmt(res.totalCost)} บาท</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

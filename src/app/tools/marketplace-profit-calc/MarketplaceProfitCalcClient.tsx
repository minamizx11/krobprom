"use client";

import React, { useMemo, useState } from "react";
import { BadgePercent, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateMarketplaceProfit } from "@/lib/workWave19Calc";

const PRESETS = [
  { label: "Shopee (ทั่วไป ~11%)", platformFee: 8, paymentFee: 3.21 },
  { label: "Lazada (ทั่วไป ~10%)", platformFee: 7, paymentFee: 3.21 },
  { label: "TikTok Shop (ทั่วไป ~10%)", platformFee: 7, paymentFee: 3.21 },
  { label: "ขายเอง / โอนตรง (0%)", platformFee: 0, paymentFee: 0 },
];

export function MarketplaceProfitCalcClient() {
  const { showToast } = useToast();
  const [sellingPrice, setSellingPrice] = useState(390);
  const [productCost, setProductCost] = useState(150);
  const [packagingAndShippingCost, setPackagingAndShippingCost] = useState(18);
  const [platformFeePercent, setPlatformFeePercent] = useState(8);
  const [paymentFeePercent, setPaymentFeePercent] = useState(3.21);
  const [adsCostPerUnit, setAdsCostPerUnit] = useState(40);
  const [voucherSubsidy, setVoucherSubsidy] = useState(15);

  const res = useMemo(
    () =>
      calculateMarketplaceProfit({
        sellingPrice,
        productCost,
        packagingAndShippingCost,
        platformFeePercent,
        paymentFeePercent,
        adsCostPerUnit,
        voucherSubsidy,
      }),
    [
      sellingPrice,
      productCost,
      packagingAndShippingCost,
      platformFeePercent,
      paymentFeePercent,
      adsCostPerUnit,
      voucherSubsidy,
    ]
  );

  const handleCopy = async () => {
    const text = [
      "🛒 สรุปกำไรขายของออนไลน์ต่อชิ้น",
      `• ราคาขาย: ฿${sellingPrice.toLocaleString("th-TH")}`,
      `• ต้นทุนสินค้า + แพ็กกิ้ง: ฿${(productCost + packagingAndShippingCost).toLocaleString("th-TH")}`,
      `• ค่าธรรมเนียมแพลตฟอร์ม + ธุรกรรม: ฿${(res.platformFeeAmount + res.paymentFeeAmount).toLocaleString("th-TH")}`,
      `• ค่าแอด + โค้ดร้านค้า: ฿${(adsCostPerUnit + voucherSubsidy).toLocaleString("th-TH")}`,
      `• กำไรสุทธิ: ฿${res.netProfitPerUnit.toLocaleString("th-TH")} (Margin ${res.profitMarginPercent}% | ROI ${res.roiPercent}%)`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกสรุปกำไรต่อชิ้นแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const isProfit = res.netProfitPerUnit >= 0;

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณกำไรขายของ Shopee / Lazada / TikTok Shop"
      description="คำนวณกำไรสุทธิต่อชิ้นหลังหักค่าคอมมิชชัน ค่าธรรมเนียมธุรกรรม ค่ากล่อง ค่ายิงแอด และโค้ดส่วนลดร้านค้า (ปรับ % ตามหมวดสินค้าจริงได้)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setPlatformFeePercent(p.platformFee);
                  setPaymentFeePercent(p.paymentFee);
                }}
                className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ราคาขายหน้าแอป (บาท)</label>
              <input
                type="number"
                min={0}
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ต้นทุนสินค้า (บาท)</label>
              <input
                type="number"
                min={0}
                value={productCost}
                onChange={(e) => setProductCost(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าคอมมิชชัน / แคมเปญ (%)</label>
              <input
                type="number"
                min={0}
                max={50}
                step={0.1}
                value={platformFeePercent}
                onChange={(e) => setPlatformFeePercent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าธรรมเนียมธุรกรรม (%)</label>
              <input
                type="number"
                min={0}
                max={20}
                step={0.01}
                value={paymentFeePercent}
                onChange={(e) => setPaymentFeePercent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่ากล่อง / บับเบิ้ล / ส่ง (บาท)</label>
              <input
                type="number"
                min={0}
                value={packagingAndShippingCost}
                onChange={(e) => setPackagingAndShippingCost(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ค่ายิงแอดเฉลี่ยต่อชิ้น (บาท)</label>
              <input
                type="number"
                min={0}
                value={adsCostPerUnit}
                onChange={(e) => setAdsCostPerUnit(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">โค้ดส่วนลดที่ร้านออกเอง (บาท)</label>
              <input
                type="number"
                min={0}
                value={voucherSubsidy}
                onChange={(e) => setVoucherSubsidy(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            * อัตราค่าธรรมเนียมแต่ละแพลตฟอร์มอาจเปลี่ยนแปลงตามหมวดสินค้าและโปรแกรมส่งฟรี/โค้ดคุ้ม กรุณาตรวจสอบอัตราจริงใน Seller Center
          </p>
        </div>

        <div
          className={`lg:col-span-5 rounded-2xl border p-5 space-y-4 ${
            isProfit ? "border-[#99F6E4] bg-[#F0FDFA]" : "border-rose-200 bg-rose-50"
          }`}
        >
          <div className="flex items-center gap-2 text-[#0F766E]">
            <BadgePercent className="h-5 w-5" />
            <h2 className="text-sm font-bold">สรุปกำไรสุทธิต่อชิ้น</h2>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500">กำไรสุทธิ (Net Profit)</p>
            <p className={`text-3xl font-extrabold ${isProfit ? "text-[#0F766E]" : "text-rose-600"}`}>
              ฿{res.netProfitPerUnit.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
            </p>
            <div className="mt-2 flex gap-4 text-xs font-bold text-slate-600">
              <span>Margin: {res.profitMarginPercent}%</span>
              <span>ROI: {res.roiPercent}%</span>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs space-y-1.5 text-slate-600">
            <div className="flex justify-between">
              <span>ค่าคอมมิชชันแพลตฟอร์ม ({platformFeePercent}%)</span>
              <span className="font-semibold">฿{res.platformFeeAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>ค่าธรรมเนียมธุรกรรม ({paymentFeePercent}%)</span>
              <span className="font-semibold">฿{res.paymentFeeAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-1.5 font-bold text-[#1E293B]">
              <span>ต้นทุนและค่าใช้จ่ายรวม</span>
              <span>฿{res.totalDeductions.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกสรุปกำไรต่อชิ้น
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

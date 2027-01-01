"use client";

import React, { useMemo, useState } from "react";
import { Copy, TrendingUp } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateRoasCpa } from "@/lib/workWave19Calc";

export function RoasCpaCalcClient() {
  const { showToast } = useToast();
  const [adSpend, setAdSpend] = useState(10000);
  const [revenue, setRevenue] = useState(35000);
  const [impressions, setImpressions] = useState(120000);
  const [clicks, setClicks] = useState(2400);
  const [orders, setOrders] = useState(70);
  const [grossMarginPercent, setGrossMarginPercent] = useState(40);

  const res = useMemo(
    () => calculateRoasCpa({ adSpend, revenue, impressions, clicks, orders, grossMarginPercent }),
    [adSpend, revenue, impressions, clicks, orders, grossMarginPercent]
  );

  const isProfitable = res.netAdProfit >= 0;

  const handleCopy = async () => {
    const text = [
      "📊 สรุปผลยิงแอด (ROAS & CPA)",
      `• งบโฆษณา: ฿${adSpend.toLocaleString("th-TH")} | ยอดขาย: ฿${revenue.toLocaleString("th-TH")}`,
      `• ROAS: ${res.roas}x (จุดคุ้มทุน Break-Even ROAS: ${res.breakEvenRoas}x)`,
      `• CPA (ต้นทุนต่อออเดอร์): ฿${res.cpa.toLocaleString("th-TH")}`,
      `• CTR: ${res.ctrPercent}% | CVR: ${res.cvrPercent}%`,
      `• กำไรสุทธิหลังหักค่าแอด: ฿${res.netAdProfit.toLocaleString("th-TH")}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกสรุปผลยิงแอดแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="คำนวณ ROAS, CPA และจุดคุ้มทุนยิงแอด"
      description="วัดความคุ้มค่าแคมเปญ Facebook / TikTok / Google Ads คำนวณ ROAS, CPA, CTR, CVR และ Break-Even ROAS จาก % กำไรขั้นต้น"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">งบโฆษณา (Ad Spend - บาท)</label>
              <input
                type="number"
                min={0}
                value={adSpend}
                onChange={(e) => setAdSpend(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ยอดขายจากแอด (Revenue - บาท)</label>
              <input
                type="number"
                min={0}
                value={revenue}
                onChange={(e) => setRevenue(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนการมองเห็น (Impressions)</label>
              <input
                type="number"
                min={0}
                value={impressions}
                onChange={(e) => setImpressions(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนคลิก (Clicks)</label>
              <input
                type="number"
                min={0}
                value={clicks}
                onChange={(e) => setClicks(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนออเดอร์ (Conversions)</label>
              <input
                type="number"
                min={0}
                value={orders}
                onChange={(e) => setOrders(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">อัตรากำไรขั้นต้นสินค้า (%)</label>
              <input
                type="number"
                min={1}
                max={100}
                value={grossMarginPercent}
                onChange={(e) => setGrossMarginPercent(Math.max(1, Math.min(100, Number(e.target.value) || 1)))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        <div
          className={`lg:col-span-5 rounded-2xl border p-5 space-y-4 ${
            isProfitable ? "border-[#99F6E4] bg-[#F0FDFA]" : "border-rose-200 bg-rose-50"
          }`}
        >
          <div className="flex items-center gap-2 text-[#0F766E]">
            <TrendingUp className="h-5 w-5" />
            <h2 className="text-sm font-bold">ผลลัพธ์แคมเปญโฆษณา</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-slate-200 p-3.5">
              <p className="text-[11px] font-semibold text-slate-500">ROAS ที่ทำได้</p>
              <p className="text-2xl font-extrabold text-[#0F766E]">{res.roas}x</p>
              <p className="text-[11px] text-slate-400">คุ้มทุนขั้นต่ำ {res.breakEvenRoas}x</p>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-3.5">
              <p className="text-[11px] font-semibold text-slate-500">CPA ต่อออเดอร์</p>
              <p className="text-2xl font-extrabold text-[#1E293B]">฿{res.cpa.toLocaleString("th-TH")}</p>
              <p className="text-[11px] text-slate-400">CTR {res.ctrPercent}% • CVR {res.cvrPercent}%</p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-500">กำไรสุทธิหลังหักค่าแอด (ประเมินจาก Margin {grossMarginPercent}%)</p>
            <p className={`text-2xl font-extrabold ${isProfitable ? "text-[#0F766E]" : "text-rose-600"}`}>
              ฿{res.netAdProfit.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกสรุป ROAS & CPA
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Percent, Copy, ArrowLeftRight } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateWht, type WhtMode } from "@/lib/businessCalc";

const WHT_PRESETS = [
  { rate: "3", label: "3% ค่าจ้างทำของ / ฟรีแลนซ์" },
  { rate: "5", label: "5% ค่าเช่า / นักแสดง" },
  { rate: "2", label: "2% ค่าโฆษณา" },
  { rate: "1", label: "1% ค่าขนส่ง" },
];

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function WhtCalcClient() {
  const { showToast } = useToast();

  const [mode, setMode] = useState<WhtMode>("forward");
  const [amount, setAmount] = useState<string>("10000");
  const [whtRate, setWhtRate] = useState<string>("3");
  const [includeVat, setIncludeVat] = useState<boolean>(false);

  const res = useMemo(
    () =>
      calculateWht({
        mode,
        amount: Number(amount) || 0,
        whtRatePct: Number(whtRate) || 0,
        includeVat,
      }),
    [mode, amount, whtRate, includeVat]
  );

  const handleCopySummary = async () => {
    const lines = [
      `สรุปยอดค่าบริการ (หัก ณ ที่จ่าย ${whtRate}%${includeVat ? " + VAT 7%" : ""})`,
      `• ยอดค่าบริการก่อนภาษี: ${fmt(res.baseAmount)} บาท`,
      ...(includeVat
        ? [
            `• ภาษีมูลค่าเพิ่ม (VAT 7%): ${fmt(res.vatAmount)} บาท`,
            `• ยอดรวมใบแจ้งหนี้: ${fmt(res.subtotalWithVat)} บาท`,
          ]
        : []),
      `• หักภาษี ณ ที่จ่าย (${whtRate}%): -${fmt(res.whtAmount)} บาท`,
      `• ยอดโอนสุทธิเข้าบัญชี: ${fmt(res.netReceivable)} บาท`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปยอดส่งลูกค้าแล้ว!", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณหัก ณ ที่จ่าย (WHT) ฟรีแลนซ์"
      description="คำนวณภาษีหัก ณ ที่จ่ายตามฐานก่อน VAT พร้อมโหมดคิดย้อนกลับ (Gross-up) สำหรับฟรีแลนซ์ที่ต้องการรู้ว่าต้องออกบิลเท่าไรจึงจะได้เงินเข้าบัญชีตามเป้า"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-2 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs">
            <button
              type="button"
              onClick={() => setMode("forward")}
              className={`rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer ${
                mode === "forward"
                  ? "bg-[#0F766E] text-white"
                  : "text-slate-600"
              }`}
            >
              คิดจากยอดบิล (Forward)
            </button>
            <button
              type="button"
              onClick={() => setMode("reverse")}
              className={`inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-xs font-bold cursor-pointer ${
                mode === "reverse"
                  ? "bg-[#0F766E] text-white"
                  : "text-slate-600"
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              คิดย้อนกลับ (Gross-up)
            </button>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                {mode === "forward"
                  ? "ยอดค่าบริการก่อนภาษี (บาท)"
                  : "ยอดเงินสุทธิที่ต้องการรับเข้าบัญชี (บาท)"}
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-3 text-xl font-bold text-[#0F766E]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-600 mb-2">
                พรีเซ็ตอัตราหัก ณ ที่จ่าย
              </span>
              <div className="grid grid-cols-2 gap-2">
                {WHT_PRESETS.map((p) => (
                  <button
                    key={p.rate}
                    type="button"
                    onClick={() => setWhtRate(p.rate)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                      whtRate === p.rate
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 items-end">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  กำหนดอัตรา WHT เอง (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={35}
                  step={0.5}
                  value={whtRate}
                  onChange={(e) => setWhtRate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeVat}
                  onChange={(e) => setIncludeVat(e.target.checked)}
                  className="h-4 w-4 accent-[#0F766E]"
                />
                <span>จดทะเบียน VAT 7%</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#115E59]">
                สรุปยอดเอกสารและเงินรับสุทธิ
              </h2>
              <Percent className="h-5 w-5 text-[#0F766E]" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
                <p className="text-[11px] font-semibold text-slate-500">
                  {mode === "reverse" ? "ต้องออกบิลก่อนภาษี" : "ยอดก่อนภาษี"}
                </p>
                <p className="mt-1 text-xl font-bold text-[#1E293B]">
                  {fmt(res.baseAmount)} บ.
                </p>
              </div>
              <div className="rounded-xl bg-[#0F766E] p-4 text-white">
                <p className="text-[11px] text-[#CCFBF1]">ยอดโอนเข้าบัญชีสุทธิ</p>
                <p className="mt-1 text-xl font-bold">
                  {fmt(res.netReceivable)} บ.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>ค่าบริการก่อนภาษี</span>
                <span className="font-semibold text-[#1E293B]">
                  {fmt(res.baseAmount)} บาท
                </span>
              </div>
              {includeVat && (
                <>
                  <div className="flex justify-between text-slate-600">
                    <span>ภาษีมูลค่าเพิ่ม (VAT 7%)</span>
                    <span className="font-semibold text-[#0F766E]">
                      +{fmt(res.vatAmount)} บาท
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>ยอดรวมใบแจ้งหนี้ (รวม VAT)</span>
                    <span className="font-semibold text-[#1E293B]">
                      {fmt(res.subtotalWithVat)} บาท
                    </span>
                  </div>
                </>
              )}
              <div className="flex justify-between text-[#B45309]">
                <span>หักภาษี ณ ที่จ่าย ({whtRate}% จากฐานก่อน VAT)</span>
                <span className="font-bold">−{fmt(res.whtAmount)} บาท</span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2.5 text-base font-bold text-[#0F766E]">
                <span>ยอดรับสุทธิ</span>
                <span>{fmt(res.netReceivable)} บาท</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              คัดลอกสรุปยอดส่งลูกค้า
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

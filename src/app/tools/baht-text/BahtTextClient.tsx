"use client";

import React, { useMemo, useState } from "react";
import { Banknote, Copy, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { numberToThaiBahtText } from "@/lib/bahtText";

const QUICK_EXAMPLES = [
  "0",
  "101",
  "12345.50",
  "1000001",
  "2500000.25",
  "15400.75",
];

export function BahtTextClient() {
  const { showToast } = useToast();
  const [rawInput, setRawInput] = useState<string>("12345.50");

  const parsed = useMemo(() => {
    const cleaned = rawInput.replace(/,/g, "").trim();
    if (!cleaned || cleaned === "-" || cleaned === ".") {
      return { valid: false, num: 0, text: "" };
    }
    const num = Number(cleaned);
    if (!Number.isFinite(num) || Math.abs(num) > 999_999_999_999.99) {
      return {
        valid: false,
        num: 0,
        text: "กรุณากรอกตัวเลขที่ถูกต้อง (ไม่เกิน 999,999 ล้านบาท)",
      };
    }
    return {
      valid: true,
      num,
      text: numberToThaiBahtText(num),
    };
  }, [rawInput]);

  const handleCopy = async () => {
    if (!parsed.valid) return;
    try {
      await navigator.clipboard.writeText(parsed.text);
      showToast("คัดลอกคำอ่านภาษาไทยลงคลิปบอร์ดแล้ว!", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้ กรุณาลองอีกครั้ง", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="แปลงตัวเลขเป็นคำอ่านบาทถ้วน (BAHTTEXT)"
      description="แปลงตัวเลขจำนวนเงินเป็นคำอ่านภาษาไทยมาตรฐานราชบัณฑิตยสภา (เหมือนสูตร BAHTTEXT ใน Excel) เหมาะสำหรับกรอกเช็ค ใบเสร็จ ใบกำกับภาษี และสัญญา"
    >
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Input Card */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="baht-input"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1E293B]"
            >
              <Banknote className="h-4 w-4 text-[#0F766E]" />
              กรอกจำนวนเงิน (บาท)
            </label>
            {rawInput && (
              <button
                type="button"
                onClick={() => setRawInput("")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0F766E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ล้าง
              </button>
            )}
          </div>

          <input
            id="baht-input"
            type="text"
            inputMode="decimal"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="เช่น 12,345.50"
            className="w-full rounded-2xl border border-[#CBD5E1] px-4 py-3.5 text-2xl font-mono font-bold text-[#0F766E] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
          />

          {/* Quick Examples */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">
              ตัวอย่างด่วน:
            </span>
            {QUICK_EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setRawInput(ex)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-mono font-semibold text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {Number(ex).toLocaleString("th-TH", {
                  minimumFractionDigits: ex.includes(".") ? 2 : 0,
                })}
              </button>
            ))}
          </div>
        </div>

        {/* Output Card */}
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 sm:p-8 space-y-5 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
            คำอ่านภาษาไทย (มาตรฐานราชบัณฑิตฯ)
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-[#115E59] leading-relaxed break-words">
            {parsed.text || "—"}
          </p>

          {parsed.valid && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Copy className="h-4 w-4" />
                คัดลอกคำอ่านภาษาไทย
              </button>
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

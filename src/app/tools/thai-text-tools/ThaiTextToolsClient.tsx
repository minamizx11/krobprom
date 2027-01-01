"use client";

import React, { useMemo, useState } from "react";
import { Languages, Copy, RotateCcw, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  analyzeThaiText,
  cleanExtraWhitespace,
  toArabicDigits,
  toThaiDigits,
} from "@/lib/thaiTextUtils";

export function ThaiTextToolsClient() {
  const { showToast } = useToast();
  const [text, setText] = useState<string>(
    "วันที่ 15 มกราคม 2570 ยินดีต้อนรับสู่ KrobProm (ครบพร้อม) ชุดเครื่องมือ 100% Client-side สำหรับคนไทย"
  );

  const stats = useMemo(() => analyzeThaiText(text), [text]);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกข้อความลงคลิปบอร์ดแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="นับคำไทย & แปลงเลขไทย–อารบิก"
      description="นับจำนวนคำภาษาไทยอย่างแม่นยำด้วย Intl.Segmenter พร้อมปุ่มแปลงตัวเลขไทย–อารบิก ล้างช่องว่างเกิน และจัดรูปแบบข้อความในคลิกเดียว"
    >
      <div className="space-y-5">
        {/* Live Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "จำนวนคำ (ไทย/อังกฤษ)", val: stats.words },
            { label: "อักขระรวมเว้นวรรค", val: stats.charsWithSpaces },
            { label: "อักขระไม่รวมเว้นวรรค", val: stats.charsWithoutSpaces },
            { label: "จำนวนบรรทัด", val: stats.lines },
            {
              label: "เวลาอ่านโดยประมาณ",
              val: `${stats.readingTimeMinutes} นาที`,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
            >
              <p className="text-[11px] font-semibold text-slate-500">
                {item.label}
              </p>
              <p className="mt-1 text-xl font-bold text-[#0F766E]">
                {typeof item.val === "number"
                  ? item.val.toLocaleString("th-TH")
                  : item.val}
              </p>
            </div>
          ))}
        </div>

        {/* Editor & Quick Transform Actions */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <Languages className="h-4 w-4 text-[#0F766E]" />
              <span>วางข้อความที่ต้องการนับคำหรือแปลง</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                disabled={!text}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#115E59] disabled:opacity-40 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอก
              </button>
              <button
                type="button"
                onClick={() => setText("")}
                disabled={!text}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ล้าง
              </button>
            </div>
          </div>

          <textarea
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="พิมพ์หรือวางบทความ รายงาน หนังสือราชการ หรือข้อความที่นี่..."
            className="w-full rounded-xl border border-[#CBD5E1] p-4 text-sm leading-relaxed"
          />

          <div className="flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
              <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" />
              แปลงด่วน:
            </span>
            <button
              type="button"
              onClick={() => {
                setText((t) => toThaiDigits(t));
                showToast("แปลงตัวเลขเป็นเลขไทย (๐-๙) แล้ว", "success");
              }}
              className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              แปลงเป็นเลขไทย (๐-๙)
            </button>
            <button
              type="button"
              onClick={() => {
                setText((t) => toArabicDigits(t));
                showToast("แปลงตัวเลขเป็นเลขอารบิก (0-9) แล้ว", "success");
              }}
              className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              แปลงเป็นเลขอารบิก (0-9)
            </button>
            <button
              type="button"
              onClick={() => {
                setText((t) => cleanExtraWhitespace(t));
                showToast("ล้างช่องว่างและบรรทัดว่างเกินแล้ว", "info");
              }}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] cursor-pointer"
            >
              ลบช่องว่างเกิน
            </button>
            <button
              type="button"
              onClick={() => setText((t) => t.toUpperCase())}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] cursor-pointer"
            >
              UPPERCASE
            </button>
            <button
              type="button"
              onClick={() => setText((t) => t.toLowerCase())}
              className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] cursor-pointer"
            >
              lowercase
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

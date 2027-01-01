"use client";

import React, { useMemo, useState } from "react";
import { Copy, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { formatSocialCaption } from "@/lib/workWave19Calc";

const SNIPPETS = ["✨ ", "✅ ", "🔥 ", "📌 ", "💬 ทักแชตสั่งซื้อได้เลยครับ/ค่ะ", "🛒 พิกัดสั่งซื้อในคอมเมนต์"];

export function SocialCaptionFormatterClient() {
  const { showToast } = useToast();
  const [rawText, setRawText] = useState(
    "🔥 โปรเดือดกลางเดือน ลดสูงสุด 30%!\n\n✅ ส่งฟรีทั่วไทยเมื่อสั่งครบ 399 บาท\n✅ มีบริการเก็บเงินปลายทาง\n\n💬 ทักแชตสั่งซื้อได้เลยวันนี้ - สิ้นเดือน\n\n#โปรโมชั่น #ของดีบอกต่อ #ช้อปออนไลน์"
  );
  const [useInvisibleBreak, setUseInvisibleBreak] = useState(true);

  const result = useMemo(
    () => formatSocialCaption(rawText, useInvisibleBreak),
    [rawText, useInvisibleBreak]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.formatted);
      showToast("คัดลอกแคปชันพร้อมโพสต์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จัดหน้าแคปชันโซเชียล IG / Facebook / TikTok"
      description="แทรกอักขระล่องหนกันบรรทัดยุบบน Instagram และ Facebook พร้อมนับตัวอักษร จำนวนบรรทัด และจำนวนแฮชแท็กทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SNIPPETS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setRawText((prev) => `${prev}${prev.endsWith("\n") || !prev ? "" : "\n"}${s}`)}
                className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#1E293B] hover:border-[#0F766E] cursor-pointer"
              >
                + {s}
              </button>
            ))}
          </div>

          <textarea
            rows={10}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="พิมพ์หรือวางแคปชันของคุณที่นี่..."
            className="w-full rounded-xl border border-[#CBD5E1] p-3.5 text-sm leading-relaxed text-[#1E293B]"
          />

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={useInvisibleBreak}
              onChange={(e) => setUseInvisibleBreak(e.target.checked)}
              className="accent-[#0F766E]"
            />
            แทรกอักขระกันบรรทัดยุบ (Braille Space) สำหรับเว้นย่อหน้าบน IG / Facebook
          </label>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <Sparkles className="h-5 w-5" />
            <h2 className="text-sm font-bold">สถิติแคปชัน & พรีวิวพร้อมโพสต์</h2>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-lg font-extrabold text-[#0F766E]">{result.charCount}</p>
              <p className="text-[11px] text-slate-500">ตัวอักษร</p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-lg font-extrabold text-[#1E293B]">{result.lineCount}</p>
              <p className="text-[11px] text-slate-500">บรรทัด</p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-lg font-extrabold text-[#D97706]">{result.hashtagCount}</p>
              <p className="text-[11px] text-slate-500">แฮชแท็ก</p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#E2E8F0] p-3.5 text-xs text-[#1E293B] whitespace-pre-wrap max-h-56 overflow-y-auto">
            {result.formatted || "พิมพ์ข้อความด้านซ้ายเพื่อดูตัวอย่าง"}
          </div>

          <p className="text-[11px] text-slate-500">
            ลิมิตแนะนำ: Instagram สูงสุด 2,200 ตัวอักษร (30 แฮชแท็ก) • TikTok สูงสุด 4,000 ตัวอักษร
          </p>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกแคปชันพร้อมโพสต์
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

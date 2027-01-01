"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { convertCitationYears } from "@/lib/studentWave16Calc";

const SAMPLE_BIB = `สมชาย ใจดี. (2567). การพัฒนาเว็บแอปพลิเคชันเพื่อการศึกษา. กรุงเทพฯ: สำนักพิมพ์มหาวิทยาลัย.
สมหญิง รักเรียน. (2565). แนวทางการออกแบบ UX/UI สำหรับนักศึกษา. วารสารเทคโนโลยีสารสนเทศ, 12(2), 45-60.`;

export function CitationYearConverterClient() {
  const { showToast } = useToast();
  const [direction, setDirection] = useState<"be-to-ad" | "ad-to-be">("be-to-ad");
  const [input, setInput] = useState(SAMPLE_BIB);

  const res = useMemo(() => convertCitationYears(input, direction), [input, direction]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(res.output);
      showToast("คัดลอกรายการอ้างอิงที่แปลงปีแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แปลงปี พ.ศ. ⇄ ค.ศ. ในรายการอ้างอิง & บรรณานุกรม"
      description="วางรายการบรรณานุกรมทั้งย่อหน้าเพื่อแปลงปี พ.ศ. เป็น ค.ศ. (หรือ ค.ศ. เป็น พ.ศ.) อัตโนมัติพร้อมกันทุกบรรทัด"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDirection("be-to-ad")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${direction === "be-to-ad" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
            >
              แปลง พ.ศ. → ค.ศ. (-543)
            </button>
            <button
              type="button"
              onClick={() => setDirection("ad-to-be")}
              className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${direction === "ad-to-be" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
            >
              แปลง ค.ศ. → พ.ศ. (+543)
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            คัดลอกผลลัพธ์ ({res.convertedCount} จุดที่แปลง)
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-600">บรรณานุกรมต้นฉบับ</label>
            <textarea
              rows={10}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-sm text-[#1E293B]"
            />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-[#0F766E]">ผลลัพธ์หลังแปลงปี</label>
            <textarea
              rows={10}
              readOnly
              value={res.output}
              className="w-full rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3 text-sm text-[#1E293B]"
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

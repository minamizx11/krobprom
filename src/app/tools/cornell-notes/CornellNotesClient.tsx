"use client";

import React, { useEffect, useState } from "react";
import { Download, Printer, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const STORAGE_KEY = "krobprom_cornell_notes_v1";

interface CornellState {
  topic: string;
  course: string;
  date: string;
  cues: string;
  notes: string;
  summary: string;
}

const DEFAULT_STATE: CornellState = {
  topic: "บทที่ 3 การสุ่มกลุ่มตัวอย่างและค่าความเชื่อมั่น",
  course: "ระเบียบวิธีวิจัย",
  date: "2027-01-01",
  cues: "- สูตร Yamane คืออะไร?\n- IOC ผ่านเกณฑ์เท่าไหร่?\n- Cronbach's Alpha ใช้ตอนไหน?",
  notes:
    "1. Taro Yamane (1973): n = N / (1 + N*e^2) ใช้เมื่อทราบจำนวนประชากรแน่นอน\n2. ค่า IOC (ผู้เชี่ยวชาญ 3–5 ท่าน) ควรมีค่า >= 0.50 เพื่อยืนยันความเที่ยงตรงเชิงเนื้อหา\n3. Cronbach's Alpha (α) ทดสอบกับกลุ่ม Try-out 30 คน ควรมีค่า >= 0.70",
  summary:
    "การตรวจสอบคุณภาพเครื่องมือวิจัยมี 2 ขั้นตอนหลัก คือ ตรวจความเที่ยงตรงด้วยค่า IOC และตรวจความเชื่อมั่นด้วย Cronbach's Alpha ก่อนนำไปเก็บข้อมูลจริง",
};

export function CornellNotesClient() {
  const { showToast } = useToast();
  const [state, setState] = useState<CornellState>(() => {
    if (typeof window === "undefined") return DEFAULT_STATE;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_STATE, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const toMarkdown = () =>
    [
      `# ${state.topic || "Cornell Notes"}`,
      `วิชา: ${state.course || "-"} | วันที่: ${state.date || "-"}`,
      ``,
      `## คำสำคัญ / คำถามทบทวน (Cues)`,
      state.cues,
      ``,
      `## บันทึกเนื้อหาหลัก (Notes)`,
      state.notes,
      ``,
      `## สรุปใจความสำคัญ (Summary)`,
      state.summary,
    ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(toMarkdown());
      showToast("คัดลอกโน้ต Cornell แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([toMarkdown()], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cornell-notes.md";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ดาวน์โหลดไฟล์ Markdown แล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="กระดาษจดโน้ตแบบ Cornell Notes พร้อมพิมพ์"
      description="จดสรุปเลกเชอร์ตามระบบ Cornell (แบ่งช่องคีย์เวิร์ด เนื้อหาหลัก และสรุปท้ายหน้า) บันทึกอัตโนมัติในเบราว์เซอร์ ส่งออก Markdown หรือสั่งพิมพ์ลงกระดาษ A4 ได้เลย"
    >
      <div className="space-y-4">
        <div className="no-print flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            คัดลอกข้อความ
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            โหลด Markdown
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            พิมพ์ A4 / PDF
          </button>
        </div>

        {/* Cornell Sheet (keep-light for crisp A4 print) */}
        <div className="keep-light rounded-2xl border-2 border-[#CBD5E1] bg-white p-6 shadow-xs space-y-4">
          <div className="grid gap-3 sm:grid-cols-12 border-b-2 border-[#0F766E] pb-4">
            <div className="sm:col-span-6">
              <label className="block text-[11px] font-bold uppercase text-[#0F766E]">
                หัวข้อบทเรียน (Topic)
              </label>
              <input
                type="text"
                value={state.topic}
                onChange={(e) => setState({ ...state, topic: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold uppercase text-[#0F766E]">
                รายวิชา (Course)
              </label>
              <input
                type="text"
                value={state.course}
                onChange={(e) => setState({ ...state, course: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold uppercase text-[#0F766E]">
                วันที่ (Date)
              </label>
              <input
                type="date"
                value={state.date}
                onChange={(e) => setState({ ...state, date: e.target.value })}
                className="mt-1 w-full rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-12 border-b-2 border-[#CBD5E1] pb-4">
            <div className="md:col-span-4 md:border-r-2 md:border-[#CBD5E1] md:pr-4">
              <label className="block text-xs font-bold text-[#0F766E] mb-1.5">
                คีย์เวิร์ด / คำถามทบทวน (Cues)
              </label>
              <textarea
                rows={12}
                value={state.cues}
                onChange={(e) => setState({ ...state, cues: e.target.value })}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B]"
              />
            </div>
            <div className="md:col-span-8">
              <label className="block text-xs font-bold text-[#0F766E] mb-1.5">
                บันทึกเนื้อหาหลัก (Main Notes)
              </label>
              <textarea
                rows={12}
                value={state.notes}
                onChange={(e) => setState({ ...state, notes: e.target.value })}
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0F766E] mb-1.5">
              สรุปใจความสำคัญด้วยภาษาตัวเอง (Summary)
            </label>
            <textarea
              rows={4}
              value={state.summary}
              onChange={(e) => setState({ ...state, summary: e.target.value })}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F0FDFA]/50 p-3 text-sm leading-relaxed text-[#1E293B]"
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

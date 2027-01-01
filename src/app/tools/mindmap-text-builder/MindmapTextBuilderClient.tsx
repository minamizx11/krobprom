"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { buildMermaidMindMap, parseIndentedOutline } from "@/lib/studentWave16Calc";

const SAMPLE_OUTLINE = `โครงงานจบการศึกษา
  บทที่ 1 บทนำ
    ที่มาและความสำคัญ
    วัตถุประสงค์
    ขอบเขตงาน
  บทที่ 2 ทฤษฎีที่เกี่ยวข้อง
    Next.js & TypeScript
    UX/UI Design
  บทที่ 3 วิธีดำเนินการ
    ออกแบบระบบ
    พัฒนาและทดสอบ`;

export function MindmapTextBuilderClient() {
  const { showToast } = useToast();
  const [outline, setOutline] = useState(SAMPLE_OUTLINE);

  const nodes = useMemo(() => parseIndentedOutline(outline), [outline]);
  const mermaid = useMemo(() => buildMermaidMindMap(outline), [outline]);

  const handleCopyMermaid = async () => {
    try {
      await navigator.clipboard.writeText(mermaid);
      showToast("คัดลอกโค้ด Mermaid Mindmap แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างแผนผัง Mind Map จากข้อความย่อหน้า"
      description="พิมพ์หัวข้อแบบย่อหน้า (เคาะเว้นวรรคทีละ 2 ช่อง) เพื่อดูโครงสร้างแผนผังต้นไม้และสร้างโค้ด Mermaid Mindmap พร้อมคัดลอก"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <label className="block text-xs font-bold text-slate-600">
            พิมพ์หัวข้อ (ย่อหน้าทีละ 2 ช่องว่างเพื่อแตกแขนง)
          </label>
          <textarea
            rows={14}
            value={outline}
            onChange={(e) => setOutline(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-sm text-[#1E293B]"
          />
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-2.5">
            <div className="text-xs font-bold uppercase text-[#0F766E]">พรีวิวโครงสร้างแผนผัง</div>
            <div className="space-y-1.5">
              {nodes.map((n, idx) => (
                <div
                  key={`${n.label}-${idx}`}
                  style={{ marginLeft: `${Math.min(n.level, 5) * 20}px` }}
                  className={`rounded-xl border px-3.5 py-2 text-sm ${
                    idx === 0
                      ? "border-[#0F766E] bg-[#0F766E] font-extrabold text-white"
                      : n.level === 1
                        ? "border-[#99F6E4] bg-white font-bold text-[#0F766E]"
                        : "border-[#E2E8F0] bg-white/80 text-[#1E293B]"
                  }`}
                >
                  {n.label}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">โค้ด Mermaid Mindmap (นำไปวางใน Notion / GitHub ได้)</span>
              <button
                type="button"
                onClick={handleCopyMermaid}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอก Mermaid
              </button>
            </div>
            <pre className="overflow-auto rounded-xl bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
              {mermaid}
            </pre>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

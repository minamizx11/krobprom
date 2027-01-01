"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { formatIeeeAndVancouver } from "@/lib/studentWave13Calc";

export function IeeeVancouverClient() {
  const { showToast } = useToast();
  const [authors, setAuthors] = useState("S. Somchai and P. Nattapong");
  const [title, setTitle] = useState("Client-Side Web Utilities for Thai Civic Workflows");
  const [source, setSource] = useState("Journal of Information Technology");
  const [year, setYear] = useState("2027");
  const [volume, setVolume] = useState("14(2)");
  const [pages, setPages] = useState("45-58");
  const [url, setUrl] = useState("");

  const citations = useMemo(
    () => formatIeeeAndVancouver({ authors, title, source, year, volume, pages, url }),
    [authors, title, source, year, volume, pages, url]
  );

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`คัดลอกรูปแบบ ${label} แล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างรายการอ้างอิงแบบ IEEE & Vancouver"
      description="กรอกรายละเอียดบทความวิจัยหรือเว็บไซต์เพื่อสร้างบรรณานุกรมมาตรฐาน IEEE (สายวิศวะ/คอมพิวเตอร์) และ Vancouver (สายวิทยาศาสตร์/แพทย์)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อผู้แต่ง (Authors)</label>
            <input type="text" value={authors} onChange={(e) => setAuthors(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#1E293B]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อบทความ / เรื่อง (Title)</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#1E293B]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อวารสาร / แหล่งที่มา (Journal / Publisher)</label>
            <input type="text" value={source} onChange={(e) => setSource(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#1E293B]" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ปี (Year)</label>
              <input type="text" value={year} onChange={(e) => setYear(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เล่มที่ (Vol.)</label>
              <input type="text" value={volume} onChange={(e) => setVolume(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เลขหน้า (Pages)</label>
              <input type="text" value={pages} onChange={(e) => setPages(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ลิงก์ URL (ถ้ามี)</label>
            <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://..." className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm text-[#1E293B]" />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#0F766E]">IEEE Format (วิศวะ / คอมพิวเตอร์)</span>
              <button type="button" onClick={() => copyText(citations.ieee, "IEEE")} className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer">
                <Copy className="h-3.5 w-3.5" />
                คัดลอก
              </button>
            </div>
            <p className="rounded-xl bg-white p-3.5 text-sm leading-relaxed text-[#1E293B] border border-[#99F6E4]">
              {citations.ieee}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-600">Vancouver Format (แพทย์ / พยาบาล / วิทย์)</span>
              <button type="button" onClick={() => copyText(citations.vancouver, "Vancouver")} className="inline-flex items-center gap-1 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer">
                <Copy className="h-3.5 w-3.5" />
                คัดลอก
              </button>
            </div>
            <p className="rounded-xl bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#1E293B] border border-[#E2E8F0]">
              {citations.vancouver}
            </p>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

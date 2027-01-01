"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { analyzeKeywordDensity } from "@/lib/studentWave16Calc";

const SAMPLE_TEXT =
  "Nextjs and TypeScript help developers build fast web applications. Web applications built with Nextjs support static generation and strong SEO. Good SEO helps students discover free study tools easily.";

export function EssayKeywordDensityClient() {
  const [text, setText] = useState(SAMPLE_TEXT);
  const [ignoreStopWords, setIgnoreStopWords] = useState(true);

  const res = useMemo(
    () => analyzeKeywordDensity(text, ignoreStopWords, 15),
    [text, ignoreStopWords]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="วิเคราะห์ความถี่คำซ้ำ & Keyword Density"
      description="วางบทความ เรียงความ หรือเนื้อหาเว็บ เพื่อดู 15 อันดับคำที่ใช้บ่อยที่สุดพร้อมเปอร์เซ็นต์สัดส่วน"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-600">ข้อความที่ต้องการวิเคราะห์</label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={ignoreStopWords}
                onChange={(e) => setIgnoreStopWords(e.target.checked)}
                className="h-4 w-4 accent-[#0F766E]"
              />
              ตัดคำเชื่อมทั่วไป (Stop words)
            </label>
          </div>
          <textarea
            rows={12}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 text-sm text-[#1E293B]"
          />
          <div className="text-xs text-slate-500">จำนวนคำที่วิเคราะห์ทั้งหมด: {res.totalWords} คำ</div>
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
          <div className="text-xs font-bold uppercase text-[#0F766E]">Top 15 คำที่พบบ่อยที่สุด</div>
          {res.items.length === 0 ? (
            <div className="text-sm text-slate-600">ยังไม่มีข้อมูลคำสำหรับวิเคราะห์</div>
          ) : (
            <div className="space-y-2">
              {res.items.map((item, idx) => (
                <div
                  key={item.word}
                  className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 space-y-1"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-bold text-[#1E293B]">
                      {idx + 1}. {item.word}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#0F766E]">
                      {item.count} ครั้ง ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F766E]"
                      style={{ width: `${Math.min(100, item.percent * 4)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

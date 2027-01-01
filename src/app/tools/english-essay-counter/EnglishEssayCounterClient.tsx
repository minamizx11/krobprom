"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { analyzeEnglishEssay } from "@/lib/studentWave16Calc";

const SAMPLE_ESSAY = `Artificial intelligence has transformed how university students research, write, and organize complex academic projects. When used responsibly, digital utilities reduce repetitive work and allow learners to focus on critical thinking.

However, students must still verify sources and develop their own analytical voice. Clear structure, concise sentences, and strong evidence remain the foundation of high-scoring essays.`;

export function EnglishEssayCounterClient() {
  const [text, setText] = useState(SAMPLE_ESSAY);
  const [targetWords, setTargetWords] = useState(250);

  const stats = useMemo(() => analyzeEnglishEssay(text), [text]);
  const pct = Math.min(100, Math.round((stats.words / Math.max(1, targetWords)) * 100));

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="นับคำเรียงความอังกฤษ & ตรวจระดับความอ่านง่าย (Essay Counter)"
      description="นับคำ ประโยค ย่อหน้า และคำนวณคะแนน Flesch Reading Ease พร้อมเทียบเป้าหมายจำนวนคำสำหรับ IELTS / TOEFL / งานเขียนวิชาการ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-bold text-slate-600">วางเรียงความภาษาอังกฤษ</label>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500">เป้าหมายคำ:</span>
              {[150, 250, 500, 1000].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTargetWords(t)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${targetWords === t ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <textarea
            rows={13}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your English essay here..."
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#1E293B]"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase text-[#0F766E]">จำนวนคำทั้งหมด</span>
              <span className="text-xs font-semibold text-slate-600">
                เป้าหมาย {targetWords} คำ ({pct}%)
              </span>
            </div>
            <div className="text-4xl font-extrabold text-[#1E293B]">{stats.words} words</div>
            <div className="h-2.5 w-full rounded-full bg-white overflow-hidden">
              <div className="h-full rounded-full bg-[#0F766E] transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "ประโยค (Sentences)", value: stats.sentences },
              { label: "ย่อหน้า (Paragraphs)", value: stats.paragraphs },
              { label: "คำเฉลี่ย/ประโยค", value: stats.avgWordsPerSentence },
              { label: "เวลาอ่านโดยประมาณ", value: `${stats.readingMinutes} นาที` },
            ].map((c) => (
              <div key={c.label} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="text-xs text-slate-500">{c.label}</div>
                <div className="mt-1 text-xl font-extrabold text-[#1E293B]">{c.value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 space-y-1">
            <div className="text-xs font-bold text-[#B45309]">
              Flesch Reading Ease: {stats.fleschScore} / 100
            </div>
            <div className="text-sm font-semibold text-[#1E293B]">{stats.levelLabel}</div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

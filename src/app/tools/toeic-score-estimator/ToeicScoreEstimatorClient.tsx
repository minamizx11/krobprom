"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { estimateToeicScore } from "@/lib/studentWave14Calc";

export function ToeicScoreEstimatorClient() {
  const [listeningCorrect, setListeningCorrect] = useState(72);
  const [readingCorrect, setReadingCorrect] = useState(65);

  const res = useMemo(
    () => estimateToeicScore(listeningCorrect, readingCorrect),
    [listeningCorrect, readingCorrect]
  );

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ประมาณคะแนน TOEIC L&R & เทียบระดับ CEFR"
      description="แปลงจำนวนข้อที่ทำถูกจากชุดข้อสอบฝึกหัด Listening (0–100) และ Reading (0–100) เป็นคะแนนสเกล 10–990 พร้อมเทียบระดับ CEFR"
      disclaimer="เป็นการแปลงคะแนนโดยประมาณจากเส้นโค้งมาตรฐานเพื่อใช้ประเมินผลตอนฝึกทำข้อสอบเท่านั้น คะแนนจริงขึ้นอยู่กับตารางแปลงคะแนนของ ETS ในแต่ละชุดข้อสอบ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-600">
                Listening ที่ทำถูก (เต็ม 100 ข้อ)
              </label>
              <span className="text-sm font-extrabold text-[#0F766E]">{listeningCorrect} ข้อ</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={listeningCorrect}
              onChange={(e) => setListeningCorrect(Number(e.target.value))}
              className="w-full accent-[#0F766E]"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={listeningCorrect}
              onChange={(e) => setListeningCorrect(Number(e.target.value))}
              className="mt-2 w-28 rounded-xl border border-[#CBD5E1] px-3 py-1.5 text-sm font-bold text-[#1E293B]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-600">
                Reading ที่ทำถูก (เต็ม 100 ข้อ)
              </label>
              <span className="text-sm font-extrabold text-[#D97706]">{readingCorrect} ข้อ</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={readingCorrect}
              onChange={(e) => setReadingCorrect(Number(e.target.value))}
              className="w-full accent-[#D97706]"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={readingCorrect}
              onChange={(e) => setReadingCorrect(Number(e.target.value))}
              className="mt-2 w-28 rounded-xl border border-[#CBD5E1] px-3 py-1.5 text-sm font-bold text-[#1E293B]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#0F766E]">
                คะแนน TOEIC โดยประมาณ
              </span>
              <span className="rounded-full bg-[#0F766E] px-3 py-1 text-xs font-bold text-white">
                CEFR {res.cefr}
              </span>
            </div>
            <div className="text-4xl font-extrabold text-[#1E293B]">
              {res.totalScore}{" "}
              <span className="text-base font-semibold text-slate-500">/ 990</span>
            </div>
            <div className="text-sm font-semibold text-slate-700">{res.levelLabel}</div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="text-xs text-slate-500">Listening Score</div>
              <div className="mt-1 text-2xl font-extrabold text-[#0F766E]">
                {res.listeningScore} <span className="text-xs font-normal text-slate-400">/ 495</span>
              </div>
            </div>
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
              <div className="text-xs text-[#B45309]">Reading Score</div>
              <div className="mt-1 text-2xl font-extrabold text-[#B45309]">
                {res.readingScore} <span className="text-xs font-normal text-slate-400">/ 495</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

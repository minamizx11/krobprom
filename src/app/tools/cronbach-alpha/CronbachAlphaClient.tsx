"use client";

import React, { useMemo, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  calculateCronbachAlpha,
  parseCronbachMatrix,
} from "@/lib/studentWave12Calc";

const SAMPLE_MATRIX = [
  "5, 5, 4, 5, 5",
  "4, 4, 4, 4, 5",
  "3, 4, 3, 4, 3",
  "2, 2, 3, 2, 2",
  "5, 4, 5, 5, 4",
  "4, 3, 4, 4, 4",
  "3, 3, 2, 3, 3",
  "5, 5, 5, 4, 5",
].join("\n");

export function CronbachAlphaClient() {
  const { showToast } = useToast();
  const [rawText, setRawText] = useState(SAMPLE_MATRIX);

  const result = useMemo(() => {
    const matrix = parseCronbachMatrix(rawText);
    return calculateCronbachAlpha(matrix);
  }, [rawText]);

  const handleCopy = async () => {
    if (!result.valid) return;
    const text = `ค่าความเชื่อมั่น Cronbach's Alpha (α) = ${result.alpha.toFixed(4)} (กลุ่มทดลอง n = ${result.respondentCount} คน, จำนวนข้อคำถาม k = ${result.itemCount} ข้อ) — ระดับความเชื่อมั่น: ${result.interpretation}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลค่าความเชื่อมั่นแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณค่าความเชื่อมั่น Cronbach's Alpha (α)"
      description="วางตารางคะแนนทดลองใช้ (Try-out) จาก Excel หรือ Google Sheets (1 แถว = ผู้ตอบ 1 คน, คอลัมน์ = ข้อคำถามแต่ละข้อ) เพื่อหาค่าความเชื่อมั่น α โดยไม่ต้องเปิด SPSS"
      disclaimer="โดยทั่วไปงานวิจัยกำหนดเกณฑ์ค่า Cronbach's Alpha ≥ 0.70 ขึ้นไปถือว่าแบบสอบถามมีความเชื่อมั่นในระดับที่ยอมรับได้"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="cronbach-input"
              className="text-sm font-bold text-[#1E293B]"
            >
              ตารางคะแนน Try-out (คั่นด้วยจุลภาค, แท็บ หรือเว้นวรรค)
            </label>
            <button
              type="button"
              onClick={() => setRawText(SAMPLE_MATRIX)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              โหลดตัวอย่าง
            </button>
          </div>

          <textarea
            id="cronbach-input"
            rows={12}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="วางข้อมูลจาก Excel เช่น&#10;5 5 4 5&#10;4 4 4 4&#10;3 3 2 3"
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3.5 font-mono text-sm text-[#1E293B] focus:border-[#0F766E] focus:outline-none"
          />

          <p className="text-xs text-slate-500">
            เคล็ดลับ: ใน Excel / Google Sheets สามารถลากคลุมเฉพาะช่องคะแนน (ไม่ต้องรวมหัวตาราง) แล้วกด Ctrl+C มาวางในช่องนี้ได้ทันที
          </p>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Cronbach&apos;s Alpha (α)
            </div>
            {result.valid ? (
              <>
                <div className="mt-2 text-4xl font-extrabold text-[#115E59]">
                  {result.alpha.toFixed(4)}
                </div>
                <div className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F766E] border border-[#99F6E4]">
                  {result.interpretation}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอกข้อความไปวางในบทที่ 3
                </button>
              </>
            ) : (
              <p className="mt-2 text-sm font-semibold text-rose-700">
                {result.error}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">จำนวนผู้ตอบ (n)</span>
              <span className="font-bold text-[#1E293B]">{result.respondentCount} คน</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">จำนวนข้อคำถาม (k)</span>
              <span className="font-bold text-[#1E293B]">{result.itemCount} ข้อ</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">ผลรวมความแปรปรวนรายข้อ (Σsᵢ²)</span>
              <span className="font-bold text-[#1E293B]">{result.sumItemVariances.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">ความแปรปรวนคะแนนรวม (sₜ²)</span>
              <span className="font-bold text-[#1E293B]">{result.totalVariance.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

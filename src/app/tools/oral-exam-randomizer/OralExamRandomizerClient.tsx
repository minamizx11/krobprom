"use client";

import React, { useEffect, useState } from "react";
import { Dices, Pause, Play, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

const DEFAULT_QUESTIONS = [
  "อธิบายที่มาและความสำคัญของโปรเจกต์นี้ภายใน 1 นาที ว่าแก้ปัญหาอะไรให้ใคร?",
  "งานของคุณแตกต่างจากระบบหรือแอปที่มีอยู่แล้วในตลาดอย่างไร?",
  "ทำไมถึงเลือกใช้เครื่องมือ/เทคโนโลยีชุดนี้แทนทางเลือกอื่น?",
  "กลุ่มตัวอย่างและวิธีประเมินผลความพึงพอใจหรือประสิทธิภาพของคุณมีขั้นตอนอย่างไร?",
  "ข้อจำกัดสำคัญของงานชิ้นนี้คืออะไร และถ้ามีเวลาเพิ่มอยากพัฒนาต่อด้านไหน?",
  "อธิบายขั้นตอนการทำงานของระบบตั้งแต่ผู้ใช้กรอกข้อมูลจนได้ผลลัพธ์",
  "หากมีข้อมูลผิดพลาดหรือผู้ใช้กรอกข้อมูลไม่ครบ ระบบจัดการอย่างไร?",
  "ส่วนไหนของโปรเจกต์ที่ยากที่สุด และคุณแก้ปัญหานั้นได้อย่างไร?",
];

export function OralExamRandomizerClient() {
  const [bankText, setBankText] = useState(DEFAULT_QUESTIONS.join("\n"));
  const [askedIndexes, setAskedIndexes] = useState<number[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<string>(DEFAULT_QUESTIONS[0]);
  const [timerSec, setTimerSec] = useState(60);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);

  const questions = bankText
    .split(/\r?\n/)
    .map((q) => q.trim())
    .filter(Boolean);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const drawNext = () => {
    if (questions.length === 0) return;
    let remaining = questions.map((_, idx) => idx).filter((i) => !askedIndexes.includes(i));
    let nextAsked = [...askedIndexes];
    if (remaining.length === 0) {
      remaining = questions.map((_, idx) => idx);
      nextAsked = [];
    }
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    setAskedIndexes([...nextAsked, pick]);
    setCurrentQuestion(questions[pick]);
    setRunning(false);
    setSecondsLeft(timerSec);
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สุ่มคำถามซ้อมสอบปากเปล่า & สอบจบ (Oral Defense Trainer)"
      description="ซ้อมตอบคำถามกรรมการสอบโปรเจกต์จบ สอบวิทยานิพนธ์ หรือสัมภาษณ์ทุน พร้อมตัวจับเวลาตอบ 60/120 วินาที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-[#0F766E]">คำถามปัจจุบัน</span>
              <span className="text-xs font-semibold text-slate-600">
                ซ้อมแล้ว {askedIndexes.length} / {questions.length} ข้อ
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-extrabold leading-relaxed text-[#1E293B]">
              {currentQuestion}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#99F6E4]">
              <div className="flex items-center gap-2">
                <span className="font-mono text-3xl font-extrabold text-[#0F766E]">
                  {secondsLeft}s
                </span>
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#99F6E4] bg-white px-3 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
                >
                  {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {running ? "หยุด" : "จับเวลาตอบ"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(timerSec);
                  }}
                  aria-label="รีเซ็ตเวลา"
                  className="rounded-xl border border-[#99F6E4] bg-white p-2 text-[#0F766E] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={drawNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Dices className="h-4 w-4" />
                สุ่มคำถามข้อถัดไป
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">เวลาตอบต่อข้อ:</span>
            {[30, 60, 120, 180].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setTimerSec(s);
                  setSecondsLeft(s);
                  setRunning(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${timerSec === s ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
              >
                {s} วิ
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-2">
          <label className="block text-xs font-bold text-slate-600">
            คลังคำถาม (แก้ไขหรือเพิ่มคำถามเฉพาะสาขา บรรทัดละ 1 ข้อ)
          </label>
          <textarea
            rows={13}
            value={bankText}
            onChange={(e) => setBankText(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#1E293B]"
          />
        </div>
      </div>
    </ToolShell>
  );
}

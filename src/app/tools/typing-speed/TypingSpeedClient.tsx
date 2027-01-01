"use client";

import { useEffect, useState } from "react";
import { Keyboard, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateTypingStats } from "@/lib/teenLifestyleCalc";

const THAI_TEXT =
  "การฝึกพิมพ์ดีดอย่างสม่ำเสมอช่วยให้ทำงานได้เร็วขึ้นและลดความผิดพลาดในการพิมพ์เอกสารประจำวัน เราควรวางนิ้วบนแป้นเหย้าให้ถูกต้อง มองที่หน้าจอแทนการก้มมองคีย์บอร์ด และรักษาจังหวะการพิมพ์ให้สม่ำเสมอเพื่อความแม่นยำสูงสุดในการทำงานยุคดิจิทัล";

const EN_TEXT =
  "Consistent typing practice builds muscle memory and improves both speed and accuracy for daily study and work. Keep your fingers on the home row, look at the screen instead of the keyboard, and focus on steady rhythm rather than rushing through difficult words.";

export function TypingSpeedClient() {
  const [lang, setLang] = useState<"th" | "en">("th");
  const [duration, setDuration] = useState<30 | 60>(60);
  const [typed, setTyped] = useState("");
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const targetText = lang === "th" ? THAI_TEXT : EN_TEXT;

  useEffect(() => {
    if (!isRunning || isFinished) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, isFinished]);

  const elapsed = duration - timeLeft;
  const stats = calculateTypingStats(targetText, typed, elapsed > 0 ? elapsed : 1);

  const handleReset = (nextLang = lang, nextDur = duration) => {
    setLang(nextLang);
    setDuration(nextDur);
    setTyped("");
    setTimeLeft(nextDur);
    setIsRunning(false);
    setIsFinished(false);
  };

  const handleInputChange = (val: string) => {
    if (isFinished) return;
    if (!isRunning && val.length > 0) {
      setIsRunning(true);
    }
    setTyped(val);
    if (val.length >= targetText.length) {
      setIsRunning(false);
      setIsFinished(true);
    }
  };

  const targetChars = Array.from(targetText);
  const typedChars = Array.from(typed);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ทดสอบความเร็วพิมพ์ดีด ไทย–อังกฤษ (WPM)"
      description="สลับภาษาไทย-อังกฤษ เลือกจับเวลา 30 หรือ 60 วินาที เริ่มจับเวลาทันทีเมื่อกดพิมพ์ตัวแรก"
      clientSideNote
    >
      <div className="space-y-5">
        {/* Controls & Live Stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleReset("th", duration)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                lang === "th"
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              ภาษาไทย
            </button>
            <button
              type="button"
              onClick={() => handleReset("en", duration)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                lang === "en"
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
              }`}
            >
              English
            </button>
            <span className="mx-1 text-slate-300">|</span>
            {([30, 60] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => handleReset(lang, sec)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                  duration === sec
                    ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                    : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                {sec} วิ
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleReset(lang, duration)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            เริ่มใหม่
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-center dark:border-teal-800 dark:bg-teal-950/40">
            <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
              เวลาคงเหลือ
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-teal-900 dark:text-teal-100">
              {timeLeft}s
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500">ความเร็ว (WPM)</div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
              {elapsed > 0 ? stats.wpm : 0}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs text-slate-500">อักขระ/นาที (CPM)</div>
            <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-100">
              {elapsed > 0 ? stats.cpm : 0}
            </div>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-center dark:border-amber-800/60 dark:bg-amber-950/30">
            <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
              ความแม่นยำ
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-amber-700 dark:text-amber-400">
              {stats.accuracyPct}%
            </div>
          </div>
        </div>

        {/* Target Passage with Live Highlight */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <Keyboard className="h-4 w-4 text-teal-700 dark:text-teal-400" />
            ข้อความต้นแบบ (เขียว = ถูก / แดง = ผิด)
          </div>
          <div className="mb-4 select-none rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-loose dark:border-slate-800 dark:bg-slate-800/60">
            {targetChars.map((ch, idx) => {
              let cls = "text-slate-500 dark:text-slate-400";
              if (idx < typedChars.length) {
                cls =
                  typedChars[idx] === ch
                    ? "text-emerald-700 dark:text-emerald-400 font-semibold"
                    : "bg-red-200 text-red-900 dark:bg-red-900/70 dark:text-red-200";
              } else if (idx === typedChars.length && !isFinished) {
                cls = "border-b-2 border-teal-600 text-slate-900 dark:text-white";
              }
              return (
                <span key={idx} className={cls}>
                  {ch}
                </span>
              );
            })}
          </div>

          <textarea
            rows={4}
            value={typed}
            disabled={isFinished}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="คลิกที่นี่แล้วเริ่มพิมพ์ข้อความด้านบนเพื่อจับเวลาทันที..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900 outline-none focus:border-teal-600 disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:disabled:bg-slate-800/50"
          />

          {isFinished && (
            <div className="mt-3 rounded-xl border border-teal-200 bg-teal-50 p-3.5 text-sm font-semibold text-teal-900 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200">
              จบการทดสอบ! ความเร็วของคุณคือ {stats.wpm} WPM ({stats.cpm} CPM) • ถูก {stats.correctChars} ตัว / ผิด {stats.incorrectChars} ตัว (แม่นยำ {stats.accuracyPct}%)
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

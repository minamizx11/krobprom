"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Play, Pause, RotateCcw, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculatePresentationPacing } from "@/lib/studentWave12Calc";

function formatMMSS(seconds: number): string {
  const abs = Math.max(0, Math.floor(seconds));
  const m = Math.floor(abs / 60);
  const s = abs % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function playBeep(freq = 880, durationMs = 180) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.value = 0.15;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    setTimeout(() => {
      osc.stop();
      ctx.close().catch(() => {});
    }, durationMs);
  } catch {
    // ignore audio block
  }
}

export function PresentationTimerClient() {
  const [totalMinutes, setTotalMinutes] = useState(10);
  const [slideCount, setSlideCount] = useState(12);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const warnedRef = useRef<{ yellow: boolean; red: boolean; done: boolean }>({
    yellow: false,
    red: false,
    done: false,
  });

  const pacing = useMemo(
    () => calculatePresentationPacing(totalMinutes, slideCount),
    [totalMinutes, slideCount]
  );

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = Math.max(0, prev - 1);
        if (soundOn) {
          if (next === pacing.yellowAtSecondsLeft && !warnedRef.current.yellow) {
            warnedRef.current.yellow = true;
            playBeep(660, 160);
          } else if (next === pacing.redAtSecondsLeft && !warnedRef.current.red) {
            warnedRef.current.red = true;
            playBeep(880, 220);
          } else if (next === 0 && !warnedRef.current.done) {
            warnedRef.current.done = true;
            playBeep(520, 450);
          }
        }
        if (next === 0) setRunning(false);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, soundOn, pacing.yellowAtSecondsLeft, pacing.redAtSecondsLeft]);

  const handleReset = (mins = totalMinutes) => {
    setRunning(false);
    setSecondsLeft(Math.max(1, mins) * 60);
    setCurrentSlide(1);
    warnedRef.current = { yellow: false, red: false, done: false };
  };

  const statusColor =
    secondsLeft === 0 || secondsLeft <= pacing.redAtSecondsLeft
      ? "border-rose-300 bg-rose-50 text-rose-700"
      : secondsLeft <= pacing.yellowAtSecondsLeft
        ? "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]"
        : "border-[#99F6E4] bg-[#F0FDFA] text-[#115E59]";

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จับเวลาซ้อมพรีเซนต์งาน / สอบโปรเจกต์จบ"
      description="ตั้งเวลาพรีเซนต์และจำนวนสไลด์เพื่อคุมจังหวะการพูด พร้อมแถบสีเตือนเขียว → เหลือง → แดง และเสียงบี๊บเตือนช่วงใกล้หมดเวลา"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                เวลารวม (นาที)
              </label>
              <input
                type="number"
                min={1}
                max={120}
                value={totalMinutes}
                onChange={(e) => {
                  const val = Math.max(1, Number(e.target.value));
                  setTotalMinutes(val);
                  if (!running) handleReset(val);
                }}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                จำนวนสไลด์ (แผ่น)
              </label>
              <input
                type="number"
                min={1}
                max={200}
                value={slideCount}
                onChange={(e) => setSlideCount(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[5, 10, 15, 20].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setTotalMinutes(m);
                  handleReset(m);
                }}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {m} นาที
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>เวลาเฉลี่ยต่อสไลด์</span>
              <strong className="text-[#0F766E]">{pacing.secondsPerSlide} วินาที/สไลด์</strong>
            </div>
            <div className="flex justify-between">
              <span>แจ้งเตือนสีเหลืองเมื่อเหลือ</span>
              <strong>{formatMMSS(pacing.yellowAtSecondsLeft)}</strong>
            </div>
            <div className="flex justify-between">
              <span>แจ้งเตือนสีแดงเมื่อเหลือ</span>
              <strong>{formatMMSS(pacing.redAtSecondsLeft)}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSoundOn((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] cursor-pointer"
          >
            {soundOn ? <Volume2 className="h-4 w-4 text-[#0F766E]" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
            {soundOn ? "เปิดเสียงเตือนบี๊บ" : "ปิดเสียงเตือน"}
          </button>
        </div>

        <div className={`lg:col-span-7 rounded-2xl border p-8 flex flex-col items-center justify-center text-center transition-colors ${statusColor}`}>
          <div className="text-xs font-bold uppercase tracking-wider opacity-80">
            สไลด์ที่ {currentSlide} / {slideCount}
          </div>
          <div className="mt-3 font-mono text-6xl sm:text-7xl font-extrabold tracking-tight">
            {formatMMSS(secondsLeft)}
          </div>
          <div className="mt-2 text-xs font-semibold opacity-80">
            {secondsLeft === 0
              ? "หมดเวลาพรีเซนต์แล้ว!"
              : secondsLeft <= pacing.redAtSecondsLeft
                ? "ใกล้หมดเวลา — เตรียมสรุปจบ"
                : secondsLeft <= pacing.yellowAtSecondsLeft
                  ? "เข้าช่วงท้าย — เร่งจังหวะเล็กน้อย"
                  : "จังหวะกำลังดี"}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "หยุดชั่วคราว" : "เริ่มจับเวลา"}
            </button>

            <button
              type="button"
              onClick={() =>
                setCurrentSlide((s) => Math.min(slideCount, s + 1))
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-white px-4 py-3 text-sm font-bold text-[#0F766E] hover:bg-[#F0FDFA] cursor-pointer"
            >
              สไลด์ถัดไป
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => handleReset()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              รีเซ็ต
            </button>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

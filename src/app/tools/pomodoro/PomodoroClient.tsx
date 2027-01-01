"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type TimerMode = "focus" | "short" | "long";

interface TaskItem {
  id: string;
  text: string;
  done: boolean;
}

const TASKS_STORAGE_KEY = "krobprom_pomodoro_tasks_v1";
const TASKS_EVENT = "krobprom-pomodoro-tasks";
const EMPTY_TASKS = "[]";

function subscribeTasks(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(TASKS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(TASKS_EVENT, handler);
  };
}

function getTasksSnapshot(): string {
  try {
    return window.localStorage.getItem(TASKS_STORAGE_KEY) ?? EMPTY_TASKS;
  } catch {
    return EMPTY_TASKS;
  }
}

function writeTasks(next: TaskItem[]) {
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(TASKS_EVENT));
  } catch {
    // Ignore storage errors
  }
}

/** Synthesize a pleasant double-chime notification using Web Audio API (100% offline, zero audio files) */
function playOfflineChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.22);
      gain.gain.setValueAtTime(0.001, now + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.25, now + idx * 0.22 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.22 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.22);
      osc.stop(now + idx * 0.22 + 0.48);
    });

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 1200);
  } catch {
    // Ignore audio context restrictions
  }
}

export function PomodoroClient() {
  const { showToast } = useToast();

  const [mode, setMode] = useState<TimerMode>("focus");
  const [durations, setDurations] = useState<Record<TimerMode, number>>({
    focus: 25,
    short: 5,
    long: 15,
  });
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [newTask, setNewTask] = useState<string>("");

  const rawTasks = useSyncExternalStore(
    subscribeTasks,
    getTasksSnapshot,
    () => EMPTY_TASKS
  );

  const tasks = useMemo<TaskItem[]>(() => {
    try {
      const parsed = JSON.parse(rawTasks) as TaskItem[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawTasks]);

  // Countdown interval with guaranteed clearInterval cleanup
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setRunning(false);
          if (soundEnabled) playOfflineChime();
          showToast(
            mode === "focus"
              ? "หมดเวลาโฟกัสแล้ว! ได้เวลาพักสายตา"
              : "หมดเวลาพักแล้ว! พร้อมลุยรอบถัดไป",
            "success"
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [running, soundEnabled, mode, showToast]);

  const handleSwitchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(durations[nextMode] * 60);
  };

  const handleDurationChange = (minutes: number) => {
    const safeMin = Math.max(1, Math.min(120, Math.round(minutes || 1)));
    setDurations((prev) => ({ ...prev, [mode]: safeMin }));
    setRunning(false);
    setSecondsLeft(safeMin * 60);
  };

  const handleAddTask = () => {
    const txt = newTask.trim();
    if (!txt) return;
    writeTasks([
      ...tasks,
      { id: `t-${Date.now()}`, text: txt, done: false },
    ]);
    setNewTask("");
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จับเวลา Pomodoro & โฟกัส"
      description="บริหารเวลาทำงานและอ่านหนังสือด้วยเทคนิค Pomodoro (25 / 5 / 15 นาที) พร้อมเสียงแจ้งเตือนด้วย Web Audio API แบบ Offline 100% และรายการ Task บันทึกในเครื่อง"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Timer */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-6 text-center">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "focus", label: "โฟกัส" },
                  { id: "short", label: "พักสั้น" },
                  { id: "long", label: "พักยาว" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSwitchMode(m.id)}
                  className={`rounded-xl py-2 text-xs font-bold cursor-pointer ${
                    mode === m.id
                      ? "bg-[#0F766E] text-white"
                      : "bg-white border border-[#99F6E4] text-[#0F766E]"
                  }`}
                >
                  {m.label} ({durations[m.id]} น.)
                </button>
              ))}
            </div>

            <div className="rounded-2xl bg-white border border-[#99F6E4] py-10 px-4">
              <p className="font-mono text-6xl sm:text-7xl font-bold tracking-tight text-[#0F766E]">
                {mm}:{ss}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-7 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] cursor-pointer"
              >
                {running ? (
                  <>
                    <Pause className="h-4 w-4" />
                    หยุดชั่วคราว
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    เริ่มจับเวลา
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(durations[mode] * 60);
                }}
                aria-label="รีเซ็ตเวลา"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-white px-4 py-3 text-sm font-bold text-[#0F766E] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                รีเซ็ต
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#99F6E4] pt-4 text-xs">
              <div className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-[#0F766E]" />
                <span className="font-semibold text-slate-600">ปรับนาทีโหมดนี้:</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={durations[mode]}
                  onChange={(e) => handleDurationChange(Number(e.target.value))}
                  className="w-16 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-center font-bold"
                />
              </div>

              <label className="inline-flex items-center gap-1.5 font-semibold text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#0F766E]"
                />
                <Volume2 className="h-4 w-4 text-[#0F766E]" />
                <span>เสียงแจ้งเตือน</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Daily Task List (localStorage) */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-[#1E293B]">
              รายการ Task ประจำวัน ({tasks.filter((t) => t.done).length}/
              {tasks.length})
            </h2>

            <div className="flex gap-2">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddTask();
                  }
                }}
                placeholder="เพิ่มงานที่ต้องโฟกัสวันนี้..."
                className="flex-1 rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleAddTask}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                เพิ่ม
              </button>
            </div>

            {tasks.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                ยังไม่มีรายการ Task — พิมพ์งานที่ต้องทำด้านบนแล้วเริ่มจับเวลาได้เลย
              </p>
            ) : (
              <ul className="space-y-2">
                {tasks.map((task) => (
                  <li
                    key={task.id}
                    className={`flex items-center gap-2.5 rounded-xl border p-3 ${
                      task.done
                        ? "border-[#99F6E4] bg-[#F0FDFA]"
                        : "border-[#E2E8F0] bg-[#F8FAFC]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        writeTasks(
                          tasks.map((t) =>
                            t.id === task.id ? { ...t, done: !t.done } : t
                          )
                        )
                      }
                      className="flex flex-1 items-center gap-2.5 text-left cursor-pointer"
                    >
                      {task.done ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E]" />
                      ) : (
                        <Circle className="h-5 w-5 shrink-0 text-slate-300" />
                      )}
                      <span
                        className={`text-sm font-medium ${
                          task.done
                            ? "line-through text-[#0F766E]/80"
                            : "text-[#1E293B]"
                        }`}
                      >
                        {task.text}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        writeTasks(tasks.filter((t) => t.id !== task.id))
                      }
                      aria-label="ลบ Task"
                      className="p-1 text-slate-400 hover:text-[#D97706] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

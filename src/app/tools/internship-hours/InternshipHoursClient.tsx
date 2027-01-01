"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateInternshipProgress,
  type InternshipLogEntry,
} from "@/lib/studentWave14Calc";

const STORAGE_KEY = "krobprom_internship_hours_v1";

export function InternshipHoursClient() {
  const [targetHours, setTargetHours] = useState(240);
  const [entries, setEntries] = useState<InternshipLogEntry[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      { id: "i1", date: "2027-01-01", hours: 8, note: "ปฐมนิเทศและเซ็ตอัปโปรเจกต์" },
    ];
  });

  const [date, setDate] = useState("2027-01-02");
  const [hours, setHours] = useState(8);
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // ignore
    }
  }, [entries]);

  const progress = useMemo(
    () => calculateInternshipProgress(entries, targetHours, 8),
    [entries, targetHours]
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setEntries((prev) => [
      { id: `log-${Date.now()}`, date, hours: Math.max(0.5, hours), note: note.trim() || "ฝึกงานปกติ" },
      ...prev,
    ]);
    setNote("");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="บันทึกชั่วโมงฝึกงาน / สหกิจศึกษา"
      description="ติดตามชั่วโมงฝึกงานสะสม ตั้งเป้าหมาย 240 / 320 / 480 ชั่วโมง และดูจำนวนวันที่เหลือก่อนจบฝึกงาน (บันทึกในเครื่องอัตโนมัติ)"
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
            <div className="text-xs font-semibold text-[#0F766E]">ชั่วโมงสะสม</div>
            <div className="mt-1 text-3xl font-extrabold text-[#115E59]">{progress.loggedHours} ชม.</div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">เหลืออีก</div>
            <div className="mt-1 text-3xl font-extrabold text-[#1E293B]">{progress.remainingHours} ชม.</div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">ความคืบหน้า</div>
            <div className="mt-1 text-3xl font-extrabold text-[#0F766E]">{progress.percent}%</div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">อีกประมาณ (วันละ 8 ชม.)</div>
            <div className="mt-1 text-3xl font-extrabold text-[#D97706]">{progress.estimatedDaysLeft} วัน</div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">เป้าหมายชั่วโมงรวม:</span>
              {[240, 320, 480].map((t) => (
                <button key={t} type="button" onClick={() => setTargetHours(t)} className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${targetHours === t ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600"}`}>
                  {t} ชม.
                </button>
              ))}
            </div>
            <input type="number" min={1} value={targetHours} onChange={(e) => setTargetHours(Math.max(1, Number(e.target.value)))} className="w-28 rounded-xl border border-[#CBD5E1] px-3 py-1 text-sm font-bold text-[#1E293B]" />
          </div>

          <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full bg-[#0F766E] transition-all" style={{ width: `${progress.percent}%` }} />
          </div>

          <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-12 items-end pt-2 border-t border-[#E2E8F0]">
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">วันที่</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชั่วโมง</label>
              <input type="number" step="0.5" min="0.5" max="24" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]" />
            </div>
            <div className="sm:col-span-5">
              <label className="block text-xs font-semibold text-slate-600 mb-1">งานที่ทำวันนี้</label>
              <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="เช่น ออกแบบหน้า Dashboard..." className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className="w-full inline-flex items-center justify-center gap-1 rounded-xl bg-[#0F766E] px-3 py-2 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer">
                <Plus className="h-4 w-4" />
                บันทึก
              </button>
            </div>
          </form>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0] shadow-xs">
          {entries.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">ยังไม่มีรายการบันทึกชั่วโมง</div>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between gap-3 p-4">
                <div>
                  <div className="text-sm font-bold text-[#1E293B]">{entry.note}</div>
                  <div className="text-xs text-slate-500">{entry.date}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-3 py-1 text-xs font-bold text-[#0F766E]">
                    +{entry.hours} ชม.
                  </span>
                  <button type="button" onClick={() => setEntries((p) => p.filter((x) => x.id !== entry.id))} aria-label="ลบรายการ" className="text-slate-400 hover:text-rose-600 cursor-pointer">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </ToolShell>
  );
}

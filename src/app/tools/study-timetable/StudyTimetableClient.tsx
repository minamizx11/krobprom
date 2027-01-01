"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Download } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

interface ClassSlot {
  id: string;
  day: number; // 0=Mon ... 4=Fri
  time: string;
  subject: string;
  room: string;
  color: string;
}

const DAYS = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์"];
const COLORS = [
  { label: "เขียวมินต์", bg: "#CCFBF1", text: "#115E59" },
  { label: "ฟ้าพาสเทล", bg: "#E0F2FE", text: "#0369A1" },
  { label: "เหลืองครีม", bg: "#FEF3C7", text: "#B45309" },
  { label: "ชมพูซากุระ", bg: "#FCE7F3", text: "#BE185D" },
  { label: "ม่วงลาเวนเดอร์", bg: "#EDE9FE", text: "#6D28D9" },
];

const STORAGE_KEY = "krobprom_study_timetable_v1";

const DEFAULT_SLOTS: ClassSlot[] = [
  { id: "c1", day: 0, time: "09:00 - 12:00", subject: "สถิติเพื่อการวิจัย", room: "SC-301", color: "#CCFBF1" },
  { id: "c2", day: 1, time: "13:00 - 16:00", subject: "พัฒนาเว็บแอปพลิเคชัน", room: "IT-405", color: "#E0F2FE" },
  { id: "c3", day: 2, time: "09:00 - 12:00", subject: "ภาษาอังกฤษเพื่อวิชาชีพ", room: "LA-202", color: "#FEF3C7" },
  { id: "c4", day: 3, time: "13:00 - 16:00", subject: "โครงงานพิเศษ", room: "LAB-2", color: "#FCE7F3" },
];

export function StudyTimetableClient() {
  const { showToast } = useToast();
  const [title, setTitle] = useState("ตารางเรียน เทอม 1");
  const [slots, setSlots] = useState<ClassSlot[]>(() => {
    if (typeof window === "undefined") return DEFAULT_SLOTS;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_SLOTS;
  });

  const [day, setDay] = useState(0);
  const [time, setTime] = useState("09:00 - 12:00");
  const [subject, setSubject] = useState("");
  const [room, setRoom] = useState("");
  const [color, setColor] = useState(COLORS[0].bg);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
    } catch {
      // ignore
    }
  }, [slots]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setSlots((prev) => [
      ...prev,
      {
        id: `slot-${Date.now()}`,
        day,
        time: time.trim() || "09:00 - 12:00",
        subject: subject.trim(),
        room: room.trim() || "-",
        color,
      },
    ]);
    setSubject("");
    setRoom("");
  };

  const handleExportPng = () => {
    const canvas = document.createElement("canvas");
    const width = 1200;
    const rowHeight = 145;
    const height = 140 + DAYS.length * rowHeight + 40;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#0F766E";
    ctx.fillRect(0, 0, width, 96);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(title || "ตารางเรียนรายสัปดาห์", 40, 60);

    ctx.font = "16px sans-serif";
    ctx.fillStyle = "#CCFBF1";
    ctx.fillText("สร้างด้วย KrobProm (ครบพร้อม)", width - 290, 58);

    DAYS.forEach((dayName, dayIdx) => {
      const y = 120 + dayIdx * rowHeight;
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 2;
      ctx.fillRect(32, y, width - 64, rowHeight - 16);
      ctx.strokeRect(32, y, width - 64, rowHeight - 16);

      ctx.fillStyle = "#0F766E";
      ctx.fillRect(32, y, 140, rowHeight - 16);
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText(dayName, 56, y + 72);

      const daySlots = slots
        .filter((s) => s.day === dayIdx)
        .sort((a, b) => a.time.localeCompare(b.time));

      daySlots.forEach((slot, idx) => {
        const cardW = Math.min(300, Math.floor((width - 240) / Math.max(1, daySlots.length)) - 14);
        const cardX = 190 + idx * (cardW + 14);
        const cardY = y + 14;
        const cardH = rowHeight - 44;

        ctx.fillStyle = slot.color;
        ctx.fillRect(cardX, cardY, cardW, cardH);

        const matchColor = COLORS.find((c) => c.bg === slot.color);
        ctx.fillStyle = matchColor?.text ?? "#1E293B";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText(slot.subject.slice(0, 22), cardX + 14, cardY + 34);
        ctx.font = "15px sans-serif";
        ctx.fillText(`เวลา: ${slot.time}`, cardX + 14, cardY + 62);
        ctx.fillText(`ห้อง: ${slot.room}`, cardX + 14, cardY + 86);
      });
    });

    const link = document.createElement("a");
    link.download = "study-timetable.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("ดาวน์โหลดรูปตารางเรียน PNG แล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างตารางเรียนรายสัปดาห์ & โหลดรูป PNG"
      description="เพิ่มรายวิชา วัน เวลา และห้องเรียน พร้อมเลือกโทนสีพาสเทล แล้วส่งออกเป็นไฟล์ภาพ PNG เก็บไว้ดูในมือถือได้ทันที"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                หัวข้อตารางเรียน
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <button
              type="button"
              onClick={handleExportPng}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              ดาวน์โหลดรูป PNG
            </button>
          </div>

          <form onSubmit={handleAdd} className="grid gap-3 sm:grid-cols-12 items-end border-t border-[#E2E8F0] pt-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">วัน</label>
              <select
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
              >
                {DAYS.map((d, idx) => (
                  <option key={d} value={idx}>{d}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">เวลาเรียน</label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="09:00 - 12:00"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อวิชา</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="เช่น คณิตศาสตร์"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ห้องเรียน</label>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                placeholder="IT-401"
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-2 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                เพิ่มคาบ
              </button>
            </div>
            <div className="sm:col-span-12 flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-slate-500">สีการ์ด:</span>
              {COLORS.map((c) => (
                <button
                  key={c.bg}
                  type="button"
                  onClick={() => setColor(c.bg)}
                  style={{ backgroundColor: c.bg, color: c.text }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer border ${
                    color === c.bg ? "border-[#0F766E] ring-2 ring-[#99F6E4]" : "border-transparent"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* Preview */}
        <div className="keep-light rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="text-base font-bold text-[#0F766E]">{title}</div>
          {DAYS.map((dayName, dayIdx) => {
            const daySlots = slots
              .filter((s) => s.day === dayIdx)
              .sort((a, b) => a.time.localeCompare(b.time));
            return (
              <div
                key={dayName}
                className="flex flex-col sm:flex-row gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="w-full sm:w-28 shrink-0 rounded-lg bg-[#0F766E] px-3 py-2 text-center text-sm font-bold text-white flex items-center justify-center">
                  {dayName}
                </div>
                <div className="flex flex-1 flex-wrap gap-2.5">
                  {daySlots.length === 0 ? (
                    <span className="self-center text-xs text-slate-400">ไม่มีคาบเรียน</span>
                  ) : (
                    daySlots.map((slot) => {
                      const c = COLORS.find((x) => x.bg === slot.color);
                      return (
                        <div
                          key={slot.id}
                          style={{ backgroundColor: slot.color, color: c?.text ?? "#1E293B" }}
                          className="flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 min-w-[200px]"
                        >
                          <div>
                            <div className="text-sm font-bold">{slot.subject}</div>
                            <div className="text-xs opacity-85">
                              {slot.time} • ห้อง {slot.room}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setSlots((prev) => prev.filter((x) => x.id !== slot.id))
                            }
                            aria-label="ลบคาบเรียน"
                            className="opacity-60 hover:opacity-100 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

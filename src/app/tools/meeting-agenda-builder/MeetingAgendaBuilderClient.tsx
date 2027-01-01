"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { buildMeetingAgendaText, type AgendaItem } from "@/lib/workWave18Calc";

const INITIAL_ITEMS: AgendaItem[] = [
  { id: "1", topic: "อัปเดตความคืบหน้างานสัปดาห์ที่ผ่านมา", owner: "ทุกคน", minutes: 10 },
  { id: "2", topic: "ปัญหาติดขัดและแผนแก้ไข (Blockers)", owner: "หัวหน้าทีม", minutes: 15 },
  { id: "3", topic: "กำหนดเป้าหมายและผู้รับผิดชอบสัปดาห์หน้า", owner: "PM", minutes: 15 },
];

export function MeetingAgendaBuilderClient() {
  const { showToast } = useToast();
  const [title, setTitle] = useState("ประชุมอัปเดตงานประจำสัปดาห์ (Weekly Sync)");
  const [dateTime, setDateTime] = useState("วันจันทร์ 10:00 น.");
  const [location, setLocation] = useState("Google Meet / ห้องประชุม 2");
  const [items, setItems] = useState<AgendaItem[]>(INITIAL_ITEMS);

  const res = useMemo(
    () => buildMeetingAgendaText({ title, dateTime, location, items }),
    [title, dateTime, location, items]
  );

  const addItem = () => {
    setItems((p) => [
      ...p,
      { id: String(Date.now()), topic: `หัวข้อที่ ${p.length + 1}`, owner: "ทีม", minutes: 10 },
    ]);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(res.text);
      showToast("คัดลอกวาระการประชุมแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างวาระการประชุม (Meeting Agenda Builder)"
      description="จัดหัวข้อการประชุม กำหนดผู้รับผิดชอบและเวลาแต่ละวาระ รวมเวลาอัตโนมัติพร้อมคัดลอกส่งเชิญประชุม"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อการประชุม</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">วัน / เวลา</label>
              <input
                type="text"
                value={dateTime}
                onChange={(e) => setDateTime(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">สถานที่ / ลิงก์ประชุม</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold text-slate-600">
              วาระย่อย ({items.length} ข้อ • รวม {res.totalMinutes} นาที)
            </span>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มวาระ
            </button>
          </div>

          <div className="space-y-2.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
              >
                <div className="col-span-12 sm:col-span-6">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">หัวข้อ</label>
                  <input
                    type="text"
                    value={item.topic}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === item.id ? { ...x, topic: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                  />
                </div>
                <div className="col-span-6 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">ผู้รับผิดชอบ</label>
                  <input
                    type="text"
                    value={item.owner}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === item.id ? { ...x, owner: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                  />
                </div>
                <div className="col-span-4 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">นาที</label>
                  <input
                    type="number"
                    min={1}
                    value={item.minutes}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x) => (x.id === item.id ? { ...x, minutes: Number(e.target.value) } : x))
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm font-bold text-[#0F766E]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setItems((p) => (p.length > 1 ? p.filter((x) => x.id !== item.id) : p))}
                    aria-label="ลบวาระ"
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#0F766E]">พรีวิวข้อความพร้อมส่ง</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกวาระ
            </button>
          </div>
          <pre className="whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-white p-4 font-sans text-sm leading-7 text-[#1E293B]">
            {res.text}
          </pre>
        </div>
      </div>
    </ToolShell>
  );
}

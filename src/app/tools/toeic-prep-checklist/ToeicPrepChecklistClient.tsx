"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

const STORAGE_KEY = "krobprom_toeic_prep_v1";

const SECTIONS = [
  {
    title: "1. เอกสารและกฎวันสอบจริง (ห้ามลืมเด็ดขาด)",
    items: [
      "บัตรประชาชนตัวจริง หรือ Passport ที่ยังไม่หมดอายุ (ห้ามใช้รูปถ่ายในมือถือ)",
      "ตรวจสอบรอบสอบ (เช้า 09:00 / บ่าย 13:00) และไปถึงศูนย์สอบก่อนอย่างน้อย 45-60 นาที",
      "เตรียมค่าสอบ (เงินสด/โอนตามที่ศูนย์สอบกำหนด) และบัตรนักศึกษา (ถ้าใช้สิทธิ์ส่วนลด)",
      "ไม่สวมนาฬิกาสมาร์ทวอตช์ และเตรียมฝากกระเป๋า/มือถือไว้ที่เคาน์เตอร์",
      "เสื้อคลุมกันหนาว (ห้องสอบ TOEIC มักเปิดแอร์เย็นมาก)",
    ],
  },
  {
    title: "2. แผนติว Listening (Part 1–4, 45 นาที)",
    items: [
      "ฝึกจับคีย์เวิร์ด Part 1–2 (Who/What/Where/When/Why) และระวังคำพ้องเสียง",
      "ฝึกอ่านโจทย์ Part 3–4 ล่วงหน้าก่อนเทปเริ่มพูด (Skimming Questions)",
      "จับเวลาทำข้อสอบจริงต่อเนื่อง 100 ข้อ โดยไม่กดหยุดเทป",
      "ทบทวนสำเนียง US / UK / Australia / Canada ให้คุ้นหู",
    ],
  },
  {
    title: "3. แผนติว Reading (Part 5–7, 75 นาที)",
    items: [
      "ทบทวน Grammar หลัก Part 5 (Parts of Speech, Tenses, Conjunctions, Prepositions)",
      "ตั้งเป้าคุมเวลา Part 5–6 ไม่เกิน 20 นาที เพื่อให้เหลือเวลาทำ Part 7 อย่างน้อย 55 นาที",
      "ฝึกทำบทความคู่และสามบทความ (Double & Triple Passages) แบบไม่แปลทุกคำ",
      "ท่องคำศัพท์ธุรกิจพื้นฐาน (Invoice, Itinerary, Reimbursement, Warranty, Memo)",
    ],
  },
];

export function ToeicPrepChecklistClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked]);

  const allItems = SECTIONS.flatMap((s) => s.items);
  const doneCount = allItems.filter((item) => checked[item]).length;
  const pct = Math.round((doneCount / allItems.length) * 100);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เช็กลิสต์เตรียมสอบ TOEIC & วันเข้าห้องสอบ"
      description="ติ๊กเช็กเอกสารสำคัญวันสอบจริง แผนฝึก Listening และ Reading ครบทั้ง 7 พาร์ท บันทึกอัตโนมัติในเบราว์เซอร์ของคุณ"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="text-xs font-bold text-[#0F766E]">
              พร้อมสอบแล้ว {doneCount} / {allItems.length} รายการ ({pct}%)
            </div>
            <div className="mt-2 h-2.5 w-full rounded-full bg-white overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setChecked({})}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            รีเซ็ตทั้งหมด
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3"
            >
              <h2 className="text-sm font-bold text-[#0F766E]">{sec.title}</h2>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <label
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#1E293B] cursor-pointer hover:border-[#99F6E4]"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checked[item])}
                      onChange={() =>
                        setChecked((prev) => ({ ...prev, [item]: !prev[item] }))
                      }
                      className="mt-0.5 h-4 w-4 accent-[#0F766E]"
                    />
                    <span className={checked[item] ? "line-through text-slate-400" : ""}>
                      {item}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}

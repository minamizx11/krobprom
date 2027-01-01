"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { calculateReadingTime } from "@/lib/studentWave13Calc";

export function ReadingTimeClient() {
  const [text, setText] = useState(
    "สวัสดีครับอาจารย์และเพื่อนๆ ทุกคน วันนี้กลุ่มของเราจะมานำเสนอโครงงานเรื่องการพัฒนาเว็บแอปพลิเคชันเพื่อช่วยจัดการเอกสารสำหรับนักศึกษาและบุคคลทั่วไป ซึ่งประมวลผลบนเบราว์เซอร์ 100% โดยไม่อัปโหลดข้อมูลส่วนตัวขึ้นเซิร์ฟเวอร์ครับ"
  );

  const res = useMemo(() => calculateReadingTime(text), [text]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณความยาวบทความ & เวลาพูดพรีเซนต์"
      description="วางสคริปต์พูดพรีเซนต์หรือบทความ (รองรับทั้งไทยและอังกฤษ) เพื่อประมาณเวลาอ่านเงียบและเวลาพูดนำเสนอจริง"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
            <div className="text-xs font-semibold text-[#0F766E]">เวลาพูดนำเสนอจริง</div>
            <div className="mt-1 text-2xl font-extrabold text-[#115E59]">{res.speakMinutes} นาที</div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">เวลาอ่านในใจ</div>
            <div className="mt-1 text-2xl font-extrabold text-[#1E293B]">{res.silentReadMinutes} นาที</div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">จำนวนคำประมาณการ</div>
            <div className="mt-1 text-2xl font-extrabold text-[#0F766E]">{res.wordCount.toLocaleString()}</div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">ตัวอักษร (ไม่รวมเว้นวรรค)</div>
            <div className="mt-1 text-2xl font-extrabold text-slate-700">{res.charCount.toLocaleString()}</div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <label className="block text-sm font-bold text-[#1E293B] mb-2">
            วางสคริปต์พูดหรือบทความที่นี่
          </label>
          <textarea
            rows={10}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="พิมพ์หรือวางข้อความ..."
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-sm leading-relaxed text-[#1E293B]"
          />
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Copy, Send, MessageSquare } from "lucide-react";
import { useToast } from "@/components/Toast";

const CONTACT_EMAIL = "contact@krobprom.online";

export function ContactClient() {
  const { showToast } = useToast();
  const [topic, setTopic] = useState("แจ้งบั๊ก / สูตรคำนวณคลาดเคลื่อน");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const buildMailtoHref = () => {
    const subject = `[KrobProm] ${topic}`;
    const body = [
      `หัวข้อ: ${topic}`,
      `ชื่อผู้ติดต่อ: ${name.trim() || "ไม่ระบุ"}`,
      ``,
      `รายละเอียด:`,
      message.trim() || "(กรุณากรอกรายละเอียดที่ต้องการแจ้ง)",
    ].join("\n");
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showToast("คัดลอกอีเมลติดต่อแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <div className="space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]">
          <MessageSquare className="h-3.5 w-3.5" />
          Contact Us
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
          ติดต่อทีมงาน KrobProm (ครบพร้อม)
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          พบข้อผิดพลาดของสูตรคำนวณ อยากเสนอให้เพิ่มเครื่องมือใหม่ หรือสอบถามเรื่องนโยบายความเป็นส่วนตัว
          สามารถส่งข้อความหาเราได้ตลอดเวลา ทีมงานจะตรวจสอบและตอบกลับภายใน 1–3 วันทำการ
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E]">
              <Mail className="h-4 w-4" />
              อีเมลติดต่อหลัก
            </div>
            <p className="text-base font-extrabold text-[#1E293B] break-all">{CONTACT_EMAIL}</p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกอีเมล
            </button>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-2 text-xs leading-relaxed text-slate-600">
            <p className="font-bold text-[#1E293B]">ข้อมูลที่ช่วยให้เราแก้ไขได้เร็วขึ้น:</p>
            <ul className="list-disc pl-4 space-y-1">
              <li>ชื่อเครื่องมือหรือ URL หน้าที่พบปัญหา</li>
              <li>อุปกรณ์และเบราว์เซอร์ที่ใช้ (เช่น Chrome บนมือถือ/คอม)</li>
              <li>ตัวอย่างตัวเลขหรืออาการที่พบ</li>
            </ul>
            <p className="pt-2 text-slate-500">
              อ่านเพิ่มเติมเกี่ยวกับ{" "}
              <Link href="/privacy" className="text-[#0F766E] underline">
                นโยบายความเป็นส่วนตัว
              </Link>{" "}
              และ{" "}
              <Link href="/terms" className="text-[#0F766E] underline">
                ข้อกำหนดการใช้งาน
              </Link>
            </p>
          </div>
        </div>

        <div className="md:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-[#1E293B]">ร่างข้อความส่งทางอีเมล</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">หัวข้อที่ติดต่อ</label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]"
            >
              <option value="แจ้งบั๊ก / สูตรคำนวณคลาดเคลื่อน">แจ้งบั๊ก / สูตรคำนวณคลาดเคลื่อน</option>
              <option value="เสนอไอเดียเครื่องมือใหม่">เสนอไอเดียเครื่องมือใหม่</option>
              <option value="สอบถามด้านความเป็นส่วนตัว (PDPA)">สอบถามด้านความเป็นส่วนตัว (PDPA)</option>
              <option value="ติดต่องาน / ความร่วมมือ">ติดต่องาน / ความร่วมมือ</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อของคุณ (ไม่บังคับ)</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="เช่น สมชาย / ทีมงาน..."
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">รายละเอียด</label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="อธิบายรายละเอียดที่ต้องการแจ้งหรือข้อเสนอแนะ..."
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <a
            href={buildMailtoHref()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59]"
          >
            <Send className="h-4 w-4" />
            เปิดแอปอีเมลเพื่อส่งข้อความ
          </a>
        </div>
      </div>
    </div>
  );
}

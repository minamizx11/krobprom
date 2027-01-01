"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

const STORAGE_KEY = "krobprom_offboarding_v1";

const SECTIONS = [
  {
    title: "1. เอกสาร HR & การเงินที่ต้องขอเก็บไว้",
    items: [
      "หนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) ของปีปัจจุบัน",
      "หนังสือรับรองการทำงาน (Certificate of Employment) ระบุตำแหน่งและอายุงาน",
      "ดาวน์โหลดสลิปเงินเดือนย้อนหลัง 6 เดือน (เผื่อใช้ขอสินเชื่อ/วีซ่า)",
      "ตรวจสอบวันลาพักร้อนคงเหลือที่บริษัทจ่ายคืนเป็นเงินสด",
      "เอกสารกองทุนสำรองเลี้ยงชีพ (PVD) — แจ้งโอนไปที่ใหม่ / คงเงินไว้ / RMF",
    ],
  },
  {
    title: "2. ส่งมอบงาน & สิทธิ์ประกันสังคม",
    items: [
      "ทำเอกสาร Handover สรุปงานค้าง รหัสระบบ และไฟล์สำคัญให้ผู้รับช่วงต่อ",
      "คืนทรัพย์สินบริษัท (โน้ตบุ๊ก บัตรพนักงาน กุญแจ) และขอใบเซ็นรับคืน",
      "ลบบัญชีส่วนตัว/รหัสผ่านส่วนตัวออกจากคอมพิวเตอร์บริษัท",
      "ขึ้นทะเบียนผู้ว่างงานผ่านเว็บไซต์กรมการจัดหางานภายใน 30 วัน (หากยังไม่ได้งานใหม่)",
      "เช็กสิทธิ์ประกันสังคม ม.33 (คุ้มครองต่อ 6 เดือนหลังลาออก) หรือสมัคร ม.39 ภายใน 6 เดือน",
    ],
  },
];

export function OffboardingChecklistClient() {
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
  const doneCount = allItems.filter((i) => checked[i]).length;
  const pct = Math.round((doneCount / allItems.length) * 100);

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="เช็กลิสต์ส่งมอบงาน & เอกสารก่อนลาออก (Offboarding)"
      description="ติ๊กเช็กเอกสารสำคัญที่ห้ามลืมขอจาก HR (50 ทวิ, หนังสือรับรองงาน, PVD, ประกันสังคม) และการส่งมอบงานให้ทีม"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="text-xs font-bold text-[#0F766E]">
              ดำเนินการแล้ว {doneCount} / {allItems.length} รายการ ({pct}%)
            </div>
            <div className="mt-2 h-2.5 w-full rounded-full bg-white overflow-hidden">
              <div className="h-full rounded-full bg-[#0F766E] transition-all" style={{ width: `${pct}%` }} />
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

        <div className="grid gap-6 md:grid-cols-2">
          {SECTIONS.map((sec) => (
            <div key={sec.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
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
                      onChange={() => setChecked((p) => ({ ...p, [item]: !p[item] }))}
                      className="mt-0.5 h-4 w-4 accent-[#0F766E]"
                    />
                    <span className={checked[item] ? "line-through text-slate-400" : ""}>{item}</span>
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

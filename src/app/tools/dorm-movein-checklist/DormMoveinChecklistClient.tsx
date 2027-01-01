"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

const STORAGE_KEY = "krobprom_dorm_movein_v1";

const SECTIONS = [
  {
    title: "1. ตรวจรับห้องก่อนเซ็นสัญญา (ถ่ายรูปเก็บหลักฐานทุกจุด!)",
    items: [
      "ถ่ายรูปเลขมิเตอร์น้ำและมิเตอร์ไฟฟ้าวันเข้าอยู่",
      "ทดสอบเปิดแอร์ พัดลม ไฟทุกดวง และปลั๊กไฟทุกจุด",
      "ตรวจเช็กก๊อกน้ำ ฝักบัว ชักโครก และท่อระบายน้ำไม่รั่วซึม",
      "ถ่ายรูปรอยขีดข่วนผนัง พื้น ประตู เฟอร์นิเจอร์ที่มีอยู่เดิม",
      "เช็กกุญแจ คีย์การ์ด กลอนประตู และหน้าต่างล็อกได้แน่นหนา",
      "เก็บสำเนาสัญญาเช่าและใบเสร็จรับเงินประกัน/ค่าเช่าล่วงหน้า",
    ],
  },
  {
    title: "2. ของใช้จำเป็นวันแรกที่เข้าอยู่",
    items: [
      "ชุดเครื่องนอน (ผ้าปูที่นอน หมอน ผ้าห่ม ปลอกหมอน)",
      "ปลั๊กพ่วงมีมาตรฐาน มอก. และสายชาร์จ",
      "ของใช้ห้องน้ำ (สบู่ แชมพู แปรงสีฟัน ผ้าเช็ดตัว รองเท้าแตะ)",
      "อุปกรณ์ทำความสะอาด (ไม้กวาด ไม้ถูพื้น ถังขยะ ถุงขยะ)",
      "ไม้แขวนเสื้อ ตะกร้าผ้า น้ำยาซักผ้า และราวตากผ้า",
      "ยาสามัญประจำบ้าน (พาราเซตามอล พลาสเตอร์ ยาดม)",
    ],
  },
];

export function DormMoveinChecklistClient() {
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
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="เช็กลิสต์ย้ายเข้าหอพัก & ตรวจรับห้องเช่า"
      description="รวมรายการตรวจรับห้องก่อนเซ็นสัญญา (ป้องกันโดนหักเงินประกันตอนออก) และของใช้จำเป็นสำหรับเด็กหอวันแรกที่ย้ายเข้า"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="text-xs font-bold text-[#0F766E]">
              เตรียมพร้อมแล้ว {doneCount} / {allItems.length} รายการ ({pct}%)
            </div>
            <div className="mt-2 h-2.5 w-full rounded-full bg-white overflow-hidden">
              <div className="h-full rounded-full bg-[#0F766E] transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <button type="button" onClick={() => setChecked({})} className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer">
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
                  <label key={item} className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-sm text-[#1E293B] cursor-pointer hover:border-[#99F6E4]">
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

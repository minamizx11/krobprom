"use client";

import React, { useState } from "react";
import { Shuffle, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { splitIntoGroups } from "@/lib/studentWave13Calc";

const DEFAULT_NAMES = [
  "ต้นกล้า",
  "น้ำหวาน",
  "เจมส์",
  "แพรวา",
  "ก้อง",
  "ใบเตย",
  "พีท",
  "มินนี่",
  "บอส",
  "ฟ้าใส",
  "นนท์",
  "เอิร์น",
].join("\n");

export function GroupRandomizerClient() {
  const { showToast } = useToast();
  const [rawNames, setRawNames] = useState(DEFAULT_NAMES);
  const [groupCount, setGroupCount] = useState(3);
  const [groups, setGroups] = useState<string[][]>(() =>
    splitIntoGroups(DEFAULT_NAMES.split("\n"), 3, 12345)
  );

  const handleShuffle = () => {
    const names = rawNames
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (names.length === 0) {
      showToast("กรุณาใส่รายชื่ออย่างน้อย 1 คน", "warning");
      return;
    }
    setGroups(splitIntoGroups(names, groupCount));
  };

  const handleCopy = async () => {
    const text = groups
      .map((g, i) => `กลุ่มที่ ${i + 1} (${g.length} คน):\n${g.map((n, idx) => `  ${idx + 1}. ${n}`).join("\n")}`)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกรายชื่อทุกกลุ่มแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สุ่มแบ่งกลุ่มทำรายงาน / จับคู่พรีเซนต์"
      description="วางรายชื่อเพื่อนในห้องทีละบรรทัด เลือกจำนวนกลุ่ม แล้วกดสุ่มแบ่งสมาชิกอย่างยุติธรรม พร้อมคัดลอกส่งลงกลุ่ม LINE ได้ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              รายชื่อสมาชิก (1 บรรทัดต่อ 1 คน)
            </label>
            <textarea
              rows={10}
              value={rawNames}
              onChange={(e) => setRawNames(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 text-sm text-[#1E293B]"
            />
          </div>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-600 mb-1">จำนวนกลุ่ม</label>
              <input
                type="number"
                min={1}
                max={50}
                value={groupCount}
                onChange={(e) => setGroupCount(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Shuffle className="h-4 w-4" />
              สุ่มแบ่งกลุ่ม
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกทั้งหมดส่ง LINE
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {groups.map((members, idx) => (
              <div key={idx} className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 mb-2.5">
                  <span className="text-sm font-bold text-[#0F766E]">กลุ่มที่ {idx + 1}</span>
                  <span className="rounded-full bg-[#F0FDFA] px-2.5 py-0.5 text-xs font-semibold text-[#0F766E]">
                    {members.length} คน
                  </span>
                </div>
                <ol className="space-y-1 text-sm text-[#1E293B] list-decimal list-inside">
                  {members.map((m, i) => (
                    <li key={`${m}-${i}`}>{m}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

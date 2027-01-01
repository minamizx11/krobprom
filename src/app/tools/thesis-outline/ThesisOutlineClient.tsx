"use client";

import React, { useMemo, useState } from "react";
import { Copy, Download } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  generateThesisOutline,
  type ThesisOutlineInput,
} from "@/lib/studentWave12Calc";

export function ThesisOutlineClient() {
  const { showToast } = useToast();
  const [title, setTitle] = useState(
    "การพัฒนาระบบเว็บแอปพลิเคชันจัดการเอกสารสำหรับนักศึกษา"
  );
  const [degreeLevel, setDegreeLevel] =
    useState<ThesisOutlineInput["degreeLevel"]>("bachelor");
  const [researchType, setResearchType] =
    useState<ThesisOutlineInput["researchType"]>("software");
  const [sampleGroup, setSampleGroup] = useState("นักศึกษาชั้นปีที่ 1–4 จำนวน 100 คน");

  const outlineText = useMemo(
    () =>
      generateThesisOutline({
        title,
        degreeLevel,
        researchType,
        sampleGroup,
      }),
    [title, degreeLevel, researchType, sampleGroup]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outlineText);
      showToast("คัดลอกโครงร่างวิจัย 5 บทแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([outlineText], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "thesis-outline-5-chapters.md";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ดาวน์โหลดโครงร่างเรียบร้อยแล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="วางโครงร่างวิจัย 5 บท / โปรเจกต์จบ"
      description="สร้างโครงร่างสารบัญงานวิจัย 5 บทตามระดับการศึกษา (ปวช./ปวส., ป.ตรี, ป.โท) และประเภทงานวิจัย พร้อมคัดลอกไปวางใน Microsoft Word หรือ Google Docs ได้ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              ชื่อเรื่องวิจัย / โปรเจกต์จบ
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              ระดับการศึกษา
            </label>
            <select
              value={degreeLevel}
              onChange={(e) =>
                setDegreeLevel(e.target.value as ThesisOutlineInput["degreeLevel"])
              }
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
            >
              <option value="vocational">ปวช. / ปวส. (โครงงานวิชาชีพ)</option>
              <option value="bachelor">ปริญญาตรี (ปริญญานิพนธ์ / โปรเจกต์จบ)</option>
              <option value="master">ปริญญาโท (วิทยานิพนธ์ / สารนิพนธ์)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              ลักษณะงานวิจัย (ปรับหัวข้อบทที่ 3 อัตโนมัติ)
            </label>
            <select
              value={researchType}
              onChange={(e) =>
                setResearchType(e.target.value as ThesisOutlineInput["researchType"])
              }
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#1E293B]"
            >
              <option value="quantitative">เชิงปริมาณ / แบบสอบถาม (Yamane, IOC, Likert)</option>
              <option value="software">พัฒนาซอฟต์แวร์ / แอป / สิ่งประดิษฐ์</option>
              <option value="qualitative">เชิงคุณภาพ / สัมภาษณ์เชิงลึก / กรณีศึกษา</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              กลุ่มตัวอย่าง / กลุ่มผู้ใช้งานเป้าหมาย
            </label>
            <input
              type="text"
              value={sampleGroup}
              onChange={(e) => setSampleGroup(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B]"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              คัดลอกทั้งหมด
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-sm font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              .md
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
            ตัวอย่างโครงร่าง 5 บท
          </div>
          <pre className="max-h-[540px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-sans text-sm leading-relaxed text-[#1E293B]">
            {outlineText}
          </pre>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { generateResignationLetter } from "@/lib/workWave17Calc";

export function ResignationLetterMakerClient() {
  const { showToast } = useToast();
  const [lang, setLang] = useState<"th" | "en">("th");
  const [employeeName, setEmployeeName] = useState("สมชาย ใจดี");
  const [position, setPosition] = useState("Software Engineer");
  const [department, setDepartment] = useState("Technology");
  const [managerName, setManagerName] = useState("คุณวิชัย ผู้อำนวยการฝ่ายไอที");
  const [companyName, setCompanyName] = useState("บริษัท ตัวอย่าง จำกัด");
  const [lastWorkingDay, setLastWorkingDay] = useState("31 มีนาคม 2570");
  const [reason, setReason] = useState("ต้องการเติบโตในสายอาชีพและเปิดรับโอกาสใหม่");

  const letter = useMemo(
    () =>
      generateResignationLetter({
        employeeName,
        position,
        department,
        managerName,
        companyName,
        lastWorkingDay,
        reason,
        lang,
      }),
    [employeeName, position, department, managerName, companyName, lastWorkingDay, reason, lang]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${letter.subject}\n\n${letter.body}`);
      showToast("คัดลอกจดหมายลาออกแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างจดหมายลาออกอย่างเป็นทางการ (ไทย / อังกฤษ)"
      description="กรอกรายละเอียดเพื่อสร้างจดหมายหรืออีเมลแจ้งลาออกภาษาสุภาพมืออาชีพ พร้อมคัดลอกส่งหัวหน้างานและ HR ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setLang("th")}
              className={`flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer ${lang === "th" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"}`}
            >
              ภาษาไทย
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer ${lang === "en" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"}`}
            >
              English
            </button>
          </div>

          {[
            { label: "ชื่อ-นามสกุล", value: employeeName, set: setEmployeeName },
            { label: "ตำแหน่งงาน", value: position, set: setPosition },
            { label: "แผนก / ฝ่าย", value: department, set: setDepartment },
            { label: "เรียน (ชื่อหัวหน้า / HR)", value: managerName, set: setManagerName },
            { label: "ชื่อบริษัท", value: companyName, set: setCompanyName },
            { label: "วันทำงานวันสุดท้าย", value: lastWorkingDay, set: setLastWorkingDay },
            { label: "เหตุผลการลาออก (สั้นๆ)", value: reason, set: setReason },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{f.label}</label>
              <input
                type="text"
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase text-[#0F766E]">หัวข้ออีเมล / เรื่อง</div>
              <div className="text-sm font-bold text-[#1E293B]">{letter.subject}</div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกทั้งหมด
            </button>
          </div>
          <pre className="whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-white p-5 font-sans text-sm leading-7 text-[#1E293B]">
            {letter.body}
          </pre>
        </div>
      </div>
    </ToolShell>
  );
}

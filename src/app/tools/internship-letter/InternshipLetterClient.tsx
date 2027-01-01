"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { generateInternshipLetter } from "@/lib/studentWave14Calc";

export function InternshipLetterClient() {
  const { showToast } = useToast();
  const [lang, setLang] = useState<"th" | "en">("th");
  const [studentName, setStudentName] = useState("สมชาย ใจดี");
  const [university, setUniversity] = useState("มหาวิทยาลัยเทคโนโลยี");
  const [major, setMajor] = useState("วิทยาการคอมพิวเตอร์");
  const [companyName, setCompanyName] = useState("บริษัท ตัวอย่าง เทค จำกัด");
  const [position, setPosition] = useState("Frontend Developer Intern");
  const [period, setPeriod] = useState("เมษายน – มิถุนายน 2570");
  const [skills, setSkills] = useState("React, TypeScript, Tailwind CSS และการทำงานร่วมกับทีม");
  const [phone, setPhone] = useState("081-234-5678");
  const [email, setEmail] = useState("somchai@example.com");

  const letter = useMemo(
    () =>
      generateInternshipLetter({
        studentName,
        university,
        major,
        companyName,
        position,
        period,
        skills,
        phone,
        email,
        lang,
      }),
    [studentName, university, major, companyName, position, period, skills, phone, email, lang]
  );

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`คัดลอก${label}แล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างจดหมาย & อีเมลสมัครฝึกงาน (ไทย/อังกฤษ)"
      description="กรอกข้อมูลส่วนตัวและตำแหน่งฝึกงานที่ต้องการ สร้างอีเมลสมัครฝึกงานสุภาพมืออาชีพพร้อมส่ง HR ได้ทั้งภาษาไทยและอังกฤษ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3.5">
          <div className="flex gap-2">
            <button type="button" onClick={() => setLang("th")} className={`flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer ${lang === "th" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600"}`}>
              ภาษาไทย
            </button>
            <button type="button" onClick={() => setLang("en")} className={`flex-1 rounded-xl py-2 text-xs font-bold cursor-pointer ${lang === "en" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600"}`}>
              English
            </button>
          </div>

          {[
            { label: "ชื่อ-นามสกุล", val: studentName, set: setStudentName },
            { label: "มหาวิทยาลัย / วิทยาลัย", val: university, set: setUniversity },
            { label: "สาขาวิชา", val: major, set: setMajor },
            { label: "ชื่อบริษัท / หน่วยงาน", val: companyName, set: setCompanyName },
            { label: "ตำแหน่งฝึกงาน", val: position, set: setPosition },
            { label: "ช่วงเวลาฝึกงาน", val: period, set: setPeriod },
            { label: "ทักษะเด่น", val: skills, set: setSkills },
            { label: "เบอร์โทรศัพท์", val: phone, set: setPhone },
            { label: "อีเมลติดต่อกลับ", val: email, set: setEmail },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{f.label}</label>
              <input type="text" value={f.val} onChange={(e) => f.set(e.target.value)} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#1E293B]" />
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F766E]">หัวข้ออีเมล (Subject)</span>
              <button type="button" onClick={() => copy(letter.subject, "หัวข้ออีเมล")} className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1 text-xs font-semibold text-white cursor-pointer">
                <Copy className="h-3 w-3" />
                คัดลอก
              </button>
            </div>
            <div className="rounded-xl bg-white p-3 text-sm font-bold text-[#1E293B] border border-[#99F6E4]">
              {letter.subject}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">เนื้อหาอีเมล (Body)</span>
              <button type="button" onClick={() => copy(letter.body, "เนื้อหาอีเมล")} className="inline-flex items-center gap-1 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] cursor-pointer">
                <Copy className="h-3.5 w-3.5" />
                คัดลอกเนื้อหา
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-sans text-sm leading-relaxed text-[#1E293B]">
              {letter.body}
            </pre>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

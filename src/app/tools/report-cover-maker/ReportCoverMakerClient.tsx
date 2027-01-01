"use client";

import React, { useState } from "react";
import { Printer } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

export function ReportCoverMakerClient() {
  const [reportType, setReportType] = useState("รายงาน");
  const [title, setTitle] = useState("การพัฒนาเว็บแอปพลิเคชันเครื่องมือออนไลน์เพื่อสนับสนุนการเรียนรู้");
  const [authors, setAuthors] = useState("นายสมชาย ใจดี  รหัสนักศึกษา 67010001\nนางสาวสมหญิง รักเรียน  รหัสนักศึกษา 67010002");
  const [instructor, setInstructor] = useState("ผศ.ดร.วิชาการ แนะแนว");
  const [course, setCourse] = useState("รายวิชา การพัฒนาซอฟต์แวร์สมัยใหม่ (CS301)");
  const [faculty, setFaculty] = useState("สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี");
  const [university, setUniversity] = useState("มหาวิทยาลัยตัวอย่างแห่งประเทศไทย");
  const [semester, setSemester] = useState("ภาคเรียนที่ 2 ปีการศึกษา 2569");

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างหน้าปกรายงาน A4 มาตรฐานมหาลัย (พร้อมพิมพ์/PDF)"
      description="กรอกรายละเอียดรายงานเพื่อจัดหน้าปก A4 กึ่งกลางสวยเป๊ะตามมาตรฐานวิชาการ แล้วกดพิมพ์หรือ Save as PDF ได้ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3 print:hidden">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ประเภทเอกสาร</label>
              <input
                type="text"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ภาคเรียน / ปีการศึกษา</label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อเรื่องรายงาน</label>
            <textarea
              rows={2}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ผู้จัดทำ (ขึ้นบรรทัดใหม่ได้)</label>
            <textarea
              rows={3}
              value={authors}
              onChange={(e) => setAuthors(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">เสนอ (อาจารย์ผู้สอน)</label>
            <input
              type="text"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">รายวิชา</label>
            <input
              type="text"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">สาขาวิชา / คณะ</label>
            <input
              type="text"
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">มหาวิทยาลัย / สถาบัน</label>
            <input
              type="text"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            พิมพ์หน้าปก A4 / Save as PDF
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="keep-light mx-auto aspect-[210/297] w-full max-w-[540px] rounded-2xl border border-[#CBD5E1] bg-white p-10 sm:p-14 shadow-sm flex flex-col justify-between text-center text-[#111827]">
            <div className="space-y-4 pt-6">
              <div className="text-xl font-bold">{reportType}</div>
              <div className="text-xl font-extrabold leading-relaxed">{title}</div>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-bold">จัดทำโดย</div>
              <div className="whitespace-pre-line text-sm leading-7">{authors}</div>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm font-bold">เสนอ</div>
              <div className="text-sm">{instructor}</div>
            </div>

            <div className="space-y-1.5 pb-4 text-sm leading-relaxed">
              <div>รายงานนี้เป็นส่วนหนึ่งของการศึกษา{course}</div>
              <div className="font-semibold">{faculty}</div>
              <div className="font-bold">{university}</div>
              <div>{semester}</div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

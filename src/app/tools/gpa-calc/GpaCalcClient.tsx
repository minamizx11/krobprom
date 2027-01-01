"use client";

import React, { useMemo, useState } from "react";
import { GraduationCap, Plus, Trash2, Target, AlertTriangle, CheckCircle2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  calculateGpa,
  calculateRequiredNextTermGpa,
  THAI_GRADE_POINTS,
  type ThaiGrade,
} from "@/lib/studyCalc";

type GpaTab = "calc" | "target";

const GRADES = Object.keys(THAI_GRADE_POINTS) as ThaiGrade[];

interface CourseRow {
  id: string;
  name: string;
  credits: string;
  grade: ThaiGrade;
}

export function GpaCalcClient() {
  const [tab, setTab] = useState<GpaTab>("calc");

  const [courses, setCourses] = useState<CourseRow[]>([
    { id: "c1", name: "วิชาที่ 1", credits: "3", grade: "A" },
    { id: "c2", name: "วิชาที่ 2", credits: "3", grade: "B+" },
    { id: "c3", name: "วิชาที่ 3", credits: "3", grade: "B" },
    { id: "c4", name: "วิชาที่ 4", credits: "3", grade: "A" },
  ]);
  const [prevGpax, setPrevGpax] = useState<string>("3.10");
  const [prevCredits, setPrevCredits] = useState<string>("45");

  // Target tab state
  const [curGpax, setCurGpax] = useState<string>("3.10");
  const [curCredits, setCurCredits] = useState<string>("60");
  const [targetGpax, setTargetGpax] = useState<string>("3.25");
  const [nextCredits, setNextCredits] = useState<string>("18");

  const gpaRes = useMemo(
    () =>
      calculateGpa(
        courses.map((c) => ({ credits: Number(c.credits) || 0, grade: c.grade })),
        Number(prevGpax) || 0,
        Number(prevCredits) || 0
      ),
    [courses, prevGpax, prevCredits]
  );

  const targetRes = useMemo(
    () =>
      calculateRequiredNextTermGpa(
        Number(curGpax) || 0,
        Number(curCredits) || 0,
        Number(targetGpax) || 0,
        Number(nextCredits) || 0
      ),
    [curGpax, curCredits, targetGpax, nextCredits]
  );

  const handleAddCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, name: `วิชาที่ ${prev.length + 1}`, credits: "3", grade: "B+" },
    ]);
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณเกรด GPA / GPAX"
      description="คำนวณเกรดเฉลี่ยประจำเทอมและเกรดเฉลี่ยสะสม (GPAX) ตามมาตรฐานไทย 8 ระดับ (A ถึง F) พร้อมโหมดจำลองเกรดที่ต้องทำในเทอมหน้าเพื่อแตะเป้าหมายเกียรตินิยม"
    >
      <div className="space-y-6">
        <div
          className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "calc"}
            onClick={() => setTab("calc")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
              tab === "calc" ? "bg-[#0F766E] text-white" : "text-slate-600"
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            คำนวณ GPA / GPAX
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "target"}
            onClick={() => setTab("target")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
              tab === "target" ? "bg-[#0F766E] text-white" : "text-slate-600"
            }`}
          >
            <Target className="h-4 w-4" />
            จำลองเกรดเป้าหมายเทอมหน้า
          </button>
        </div>

        {tab === "calc" ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#1E293B]">
                    รายวิชาในเทอมนี้ ({courses.length} วิชา)
                  </h2>
                  <button
                    type="button"
                    onClick={handleAddCourse}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-bold text-[#0F766E] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    เพิ่มวิชา
                  </button>
                </div>

                <div className="space-y-2">
                  {courses.map((c) => (
                    <div
                      key={c.id}
                      className="grid grid-cols-12 gap-2 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
                    >
                      <input
                        type="text"
                        value={c.name}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) =>
                              x.id === c.id ? { ...x, name: e.target.value } : x
                            )
                          )
                        }
                        aria-label="ชื่อวิชา"
                        className="col-span-5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium"
                      />
                      <input
                        type="number"
                        min={0}
                        max={12}
                        step={0.5}
                        value={c.credits}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) =>
                              x.id === c.id ? { ...x, credits: e.target.value } : x
                            )
                          )
                        }
                        aria-label="หน่วยกิต"
                        className="col-span-3 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-center text-xs font-bold"
                      />
                      <select
                        value={c.grade}
                        onChange={(e) =>
                          setCourses((prev) =>
                            prev.map((x) =>
                              x.id === c.id
                                ? { ...x, grade: e.target.value as ThaiGrade }
                                : x
                            )
                          )
                        }
                        aria-label="เกรด"
                        className="col-span-3 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold text-[#0F766E]"
                      >
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            {g} ({THAI_GRADE_POINTS[g].toFixed(1)})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() =>
                          setCourses((prev) =>
                            prev.length > 1 ? prev.filter((x) => x.id !== c.id) : prev
                          )
                        }
                        aria-label="ลบวิชา"
                        className="col-span-1 flex justify-center text-slate-400 hover:text-[#D97706] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
                <h2 className="text-sm font-bold text-[#1E293B]">
                  เกรดสะสมเดิม (ถ้าต้องการคำนวณ GPAX รวม)
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      GPAX เดิม
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={4}
                      step={0.01}
                      value={prevGpax}
                      onChange={(e) => setPrevGpax(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      หน่วยกิตสะสมเดิม
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={prevCredits}
                      onChange={(e) => setPrevCredits(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-4">
                <div className="rounded-xl bg-[#0F766E] p-5 text-white text-center">
                  <p className="text-xs text-[#CCFBF1]">เกรดเฉลี่ยเทอมนี้ (GPA)</p>
                  <p className="mt-1 text-4xl font-bold">
                    {gpaRes.termGpa.toFixed(2)}
                  </p>
                  <p className="mt-1 text-xs text-[#CCFBF1]">
                    รวม {gpaRes.termCredits} หน่วยกิต
                  </p>
                </div>

                <div className="rounded-xl bg-white border border-[#99F6E4] p-4 text-center">
                  <p className="text-xs font-semibold text-slate-500">
                    เกรดเฉลี่ยสะสมใหม่ (GPAX)
                  </p>
                  <p className="mt-1 text-3xl font-bold text-[#0F766E]">
                    {gpaRes.cumulativeGpax.toFixed(2)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    หน่วยกิตสะสมทั้งหมด {gpaRes.cumulativeCredits} หน่วยกิต
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-[#1E293B]">
                วางแผนเกรดเฉลี่ยเป้าหมาย
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    GPAX ปัจจุบัน
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={4}
                    step={0.01}
                    value={curGpax}
                    onChange={(e) => setCurGpax(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    หน่วยกิตสะสมปัจจุบัน
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={curCredits}
                    onChange={(e) => setCurCredits(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    GPAX เป้าหมาย
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={4}
                    step={0.05}
                    value={targetGpax}
                    onChange={(e) => setTargetGpax(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    หน่วยกิตที่จะลงเทอมหน้า
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={nextCredits}
                    onChange={(e) => setNextCredits(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["3.00", "3.25", "3.50", "3.60"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTargetGpax(t)}
                    className="rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-1 text-xs font-bold text-[#0F766E] cursor-pointer"
                  >
                    เป้า {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                className={`rounded-2xl border p-6 space-y-3 ${
                  targetRes.achievable
                    ? "border-[#99F6E4] bg-[#F0FDFA]"
                    : "border-[#FDE68A] bg-[#FFFBEB]"
                }`}
              >
                <div className="flex items-center gap-2">
                  {targetRes.achievable ? (
                    <CheckCircle2 className="h-6 w-6 text-[#0F766E]" />
                  ) : (
                    <AlertTriangle className="h-6 w-6 text-[#D97706]" />
                  )}
                  <h3 className="text-base font-bold text-[#1E293B]">
                    {targetRes.achievable
                      ? "สามารถทำได้ภายในเทอมหน้า!"
                      : "ยังไม่สามารถแตะเป้าได้ภายในเทอมเดียว (ต้องเกิน 4.00)"}
                  </h3>
                </div>
                <p className="text-4xl font-bold text-[#0F766E]">
                  ต้องได้ GPA {targetRes.requiredGpa.toFixed(2)}
                </p>
                <p className="text-xs text-slate-600">
                  {targetRes.achievable
                    ? `หากลงทะเบียน ${nextCredits} หน่วยกิต และทำเกรดเฉลี่ยได้ ${targetRes.requiredGpa.toFixed(2)} ขึ้นไป จะได้ GPAX ${targetGpax} ตามเป้าหมาย`
                    : "แนะนำวางแผนสะสมเกรดเพิ่มใน 2 เทอมถัดไป หรือลงหน่วยกิตเพิ่ม"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

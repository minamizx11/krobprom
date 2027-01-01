"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Clock, CalendarDays } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateExactAge, countWorkingDays } from "@/lib/landDateCalc";

type DateTab = "age" | "working-days";

export function ThaiDateCalcClient() {
  const [tab, setTab] = useState<DateTab>("age");

  // Age state (initialized on client mount to prevent hydration mismatch)
  const [birthDate, setBirthDate] = useState<string>("1995-05-15");
  const [refDate, setRefDate] = useState<string>("");
  const [beYearInput, setBeYearInput] = useState<string>("2570");

  // Working days state
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const todayIso = new Date().toISOString().slice(0, 10);
      const nextMonth = new Date();
      nextMonth.setDate(nextMonth.getDate() + 30);
      const nextMonthIso = nextMonth.toISOString().slice(0, 10);

      setRefDate((prev) => prev || todayIso);
      setStartDate((prev) => prev || todayIso);
      setEndDate((prev) => prev || nextMonthIso);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const ageRes = useMemo(
    () => (refDate ? calculateExactAge(birthDate, refDate) : null),
    [birthDate, refDate]
  );

  const workRes = useMemo(
    () => (startDate && endDate ? countWorkingDays(startDate, endDate) : null),
    [startDate, endDate]
  );

  const beNum = Number(beYearInput) || 0;
  const ceFromBe = beNum >= 543 ? beNum - 543 : null;
  const beFromCe = beNum > 0 && beNum < 2400 ? beNum + 543 : null;

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณอายุ พ.ศ. & นับวันทำงาน"
      description="คำนวณอายุเป๊ะเป็นปี เดือน วัน และจำนวนวันทั้งหมด แปลงปี พ.ศ. ⇄ ค.ศ. และนับจำนวนวันทำงานไม่รวมเสาร์-อาทิตย์ด้วยสูตร UTC ที่แม่นยำ"
    >
      <div className="space-y-6">
        <div
          className="inline-flex rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "age"}
            onClick={() => setTab("age")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
              tab === "age" ? "bg-[#0F766E] text-white" : "text-slate-600"
            }`}
          >
            <Clock className="h-4 w-4" />
            คำนวณอายุ &amp; พ.ศ.⇄ค.ศ.
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "working-days"}
            onClick={() => setTab("working-days")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${
              tab === "working-days" ? "bg-[#0F766E] text-white" : "text-slate-600"
            }`}
          >
            <CalendarDays className="h-4 w-4" />
            นับวันทำงาน (หัก ส.-อา.)
          </button>
        </div>

        {tab === "age" ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    วันเกิด (ค.ศ.)
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    นับถึงวันที่
                  </label>
                  <input
                    type="date"
                    value={refDate}
                    onChange={(e) => setRefDate(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
                <label className="block text-xs font-bold text-[#1E293B]">
                  แปลงปี พ.ศ. ⇄ ค.ศ. ด่วน
                </label>
                <input
                  type="number"
                  value={beYearInput}
                  onChange={(e) => setBeYearInput(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2 text-sm font-bold text-[#0F766E]"
                />
                <div className="text-xs text-slate-600 space-y-1">
                  {ceFromBe !== null && (
                    <p>
                      พ.ศ. {beNum} = <strong>ค.ศ. {ceFromBe}</strong>
                    </p>
                  )}
                  {beFromCe !== null && (
                    <p>
                      ค.ศ. {beNum} = <strong>พ.ศ. {beFromCe}</strong>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  อายุที่แท้จริง
                </p>
                {ageRes && ageRes.valid ? (
                  <>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
                        <p className="text-3xl font-bold text-[#0F766E]">
                          {ageRes.years}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">ปี</p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
                        <p className="text-3xl font-bold text-[#0F766E]">
                          {ageRes.months}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">เดือน</p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-4">
                        <p className="text-3xl font-bold text-[#0F766E]">
                          {ageRes.days}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">วัน</p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-[#115E59] text-center">
                      รวมทั้งหมด {ageRes.totalDays.toLocaleString("th-TH")} วัน
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    กรุณาเลือกวันเกิดที่น้อยกว่าหรือเท่ากับวันที่อ้างอิง
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  วันที่เริ่มต้น
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  วันที่สิ้นสุด
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-4">
                {workRes && workRes.valid ? (
                  <>
                    <div className="rounded-xl bg-[#0F766E] p-5 text-white text-center">
                      <p className="text-xs text-[#CCFBF1]">
                        จำนวนวันทำงาน (ไม่รวมเสาร์-อาทิตย์)
                      </p>
                      <p className="mt-1 text-4xl font-bold">
                        {workRes.workingDays} วัน
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-3.5">
                        <p className="text-xs text-slate-500">วันปฏิทินรวม</p>
                        <p className="mt-1 text-xl font-bold text-[#1E293B]">
                          {workRes.totalCalendarDays} วัน
                        </p>
                      </div>
                      <div className="rounded-xl bg-white border border-[#99F6E4] p-3.5">
                        <p className="text-xs text-slate-500">วันเสาร์-อาทิตย์</p>
                        <p className="mt-1 text-xl font-bold text-[#D97706]">
                          {workRes.weekendDays} วัน
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    กรุณาเลือกวันที่สิ้นสุดที่มากกว่าหรือเท่ากับวันที่เริ่มต้น
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

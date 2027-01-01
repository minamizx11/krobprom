"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarDays,
  Download,
  Sparkles,
  CheckCircle2,
  Circle,
  CalendarPlus,
} from "lucide-react";
import { LEAVE_PLANS_2027, type LeavePlan } from "@/data/leavePlans";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type QuarterFilter = "ALL" | "Q1" | "Q2" | "Q3" | "Q4";

function toIcsDate(dateStr: string): string {
  return dateStr.replace(/-/g, "");
}

function addOneDayIcs(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(dt.getUTCDate()).padStart(2, "0");
  return `${yy}${mm}${dd}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function generateIcsContent(plans: LeavePlan[]): string {
  const nowStamp =
    new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//KrobProm//Smart Thai Leave Planner//TH",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:KrobProm แผนลาหยุดยาว 2570",
  ];

  plans.forEach((plan) => {
    // 1. Main long-weekend block event
    lines.push(
      "BEGIN:VEVENT",
      `UID:${plan.id}-trip@krobprom.local`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${toIcsDate(plan.startDate)}`,
      `DTEND;VALUE=DATE:${addOneDayIcs(plan.endDate)}`,
      `SUMMARY:${escapeIcsText(`[หยุดยาว ${plan.totalDaysOff} วัน] ${plan.title}`)}`,
      `DESCRIPTION:${escapeIcsText(`${plan.holidayName} | ${plan.leaveDatesLabel} | ${plan.note}`)}`,
      "END:VEVENT"
    );

    // 2. Specific leave day reminder events
    plan.leaveDates.forEach((ld, idx) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${plan.id}-leave-${idx}@krobprom.local`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART;VALUE=DATE:${toIcsDate(ld)}`,
        `DTEND;VALUE=DATE:${addOneDayIcs(ld)}`,
        `SUMMARY:${escapeIcsText(`[วันลาพักร้อน] ${plan.title}`)}`,
        `DESCRIPTION:${escapeIcsText(`แนะนำยื่นใบลาล่วงหน้าสำหรับช่วง ${plan.dateRangeLabel}`)}`,
        "END:VEVENT"
      );
    });
  });

  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

function downloadIcsFile(content: string, filename: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function LeavePlannerClient() {
  const { showToast } = useToast();

  const [quota, setQuota] = useState<number>(6);
  const [quarter, setQuarter] = useState<QuarterFilter>("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "songkran-2027",
    "makha-2027",
    "fathers-constitution-2027",
  ]);

  // Compute recommended optimal plan ids within quota (sorted by totalDaysOff / leaveDaysRequired)
  const recommendedIds = useMemo(() => {
    const sorted = [...LEAVE_PLANS_2027].sort((a, b) => {
      const ratioA = a.totalDaysOff / a.leaveDaysRequired;
      const ratioB = b.totalDaysOff / b.leaveDaysRequired;
      if (ratioB !== ratioA) return ratioB - ratioA;
      return b.totalDaysOff - a.totalDaysOff;
    });

    let remaining = quota;
    const picked: string[] = [];
    for (const plan of sorted) {
      if (plan.leaveDaysRequired <= remaining) {
        picked.push(plan.id);
        remaining -= plan.leaveDaysRequired;
      }
    }
    return picked;
  }, [quota]);

  const visiblePlans = useMemo(() => {
    return LEAVE_PLANS_2027.filter(
      (p) => quarter === "ALL" || p.quarter === quarter
    );
  }, [quarter]);

  const selectedPlans = useMemo(
    () => LEAVE_PLANS_2027.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  );

  const usedLeaveDays = selectedPlans.reduce(
    (sum, p) => sum + p.leaveDaysRequired,
    0
  );
  const totalVacationDays = selectedPlans.reduce(
    (sum, p) => sum + p.totalDaysOff,
    0
  );
  const isOverQuota = usedLeaveDays > quota;

  const togglePlan = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyRecommended = () => {
    setSelectedIds(recommendedIds);
    showToast(
      `จัดแผนหยุดยาวที่คุ้มค่าที่สุดสำหรับโควต้า ${quota} วันให้เรียบร้อยแล้ว`,
      "success"
    );
  };

  const handleDownloadSingle = (plan: LeavePlan) => {
    const ics = generateIcsContent([plan]);
    downloadIcsFile(ics, `krobprom-${plan.id}.ics`);
    showToast(`ดาวน์โหลดไฟล์ปฏิทิน "${plan.title}" (.ics) แล้ว`, "success");
  };

  const handleDownloadAllSelected = () => {
    if (selectedPlans.length === 0) {
      showToast("กรุณาเลือกแผนวันลาอย่างน้อย 1 ช่วงก่อนดาวน์โหลด", "warning");
      return;
    }
    const ics = generateIcsContent(selectedPlans);
    downloadIcsFile(ics, `krobprom-leave-plan-2570.ics`);
    showToast(
      `ดาวน์โหลดไฟล์ปฏิทินรวม ${selectedPlans.length} ช่วง (.ics) เรียบร้อยแล้ว`,
      "success"
    );
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="Smart Thai Leave Planner (พ.ศ. 2570)"
      description="เลือกโควต้าวันลาพักร้อนของคุณเพื่อคัดช่วงวันหยุดยาวที่คุ้มค่าที่สุด และส่งออกเป็นไฟล์ปฏิทิน .ics ไปเพิ่มใน Google Calendar หรือ Apple Calendar ได้ทันที"
      disclaimer="วันหยุดนักขัตฤกษ์และวันหยุดชดเชยอาจปรับเปลี่ยนตามประกาศคณะรัฐมนตรีหรือนโยบายของแต่ละองค์กร กรุณาตรวจสอบกับปฏิทินบริษัทก่อนจองตั๋วเดินทาง"
    >
      <div className="space-y-6">
        {/* Top Control & Summary Bar */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="leave-quota"
                className="text-sm font-bold text-[#1E293B]"
              >
                โควต้าวันลาพักร้อนที่คุณต้องการใช้
              </label>
              <span className="rounded-xl bg-[#F0FDFA] border border-[#99F6E4] px-3 py-1 text-base font-bold text-[#0F766E]">
                {quota} วัน
              </span>
            </div>

            <input
              id="leave-quota"
              type="range"
              min={1}
              max={15}
              value={quota}
              onChange={(e) => setQuota(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>1 วัน</span>
              <span>5 วัน</span>
              <span>10 วัน</span>
              <span>15 วัน</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
              <div className="flex flex-wrap gap-1.5">
                {(["ALL", "Q1", "Q2", "Q3", "Q4"] as QuarterFilter[]).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuarter(q)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      quarter === q
                        ? "bg-[#0F766E] text-white"
                        : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 hover:border-[#99F6E4]"
                    }`}
                  >
                    {q === "ALL" ? "ทั้งปี" : q}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={applyRecommended}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                จัดแผนคุ้มสุดอัตโนมัติ ({quota} วัน)
              </button>
            </div>
          </div>

          {/* Selected Summary & Bulk Export */}
          <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white p-3.5 border border-[#99F6E4]">
                <p className="text-[11px] font-semibold text-slate-500">
                  ใช้วันลาที่เลือก
                </p>
                <p
                  className={`mt-1 text-2xl font-bold ${
                    isOverQuota ? "text-[#D97706]" : "text-[#1E293B]"
                  }`}
                >
                  {usedLeaveDays}{" "}
                  <span className="text-xs font-medium text-slate-500">
                    / {quota} วัน
                  </span>
                </p>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-[#99F6E4]">
                <p className="text-[11px] font-semibold text-slate-500">
                  ได้วันหยุดยาวรวม
                </p>
                <p className="mt-1 text-2xl font-bold text-[#0F766E]">
                  {totalVacationDays}{" "}
                  <span className="text-xs font-medium text-slate-500">วัน</span>
                </p>
              </div>
            </div>

            {isOverQuota && (
              <p className="text-xs font-semibold text-[#B45309]">
                * คุณเลือกวันลาเกินโควต้าไป {usedLeaveDays - quota} วัน สามารถปรับลดรายการหรือเพิ่มโควต้าด้านซ้ายได้
              </p>
            )}

            <button
              type="button"
              onClick={handleDownloadAllSelected}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              <CalendarPlus className="h-4 w-4" />
              ดาวน์โหลดแผนที่เลือกทั้งหมด ({selectedPlans.length} ช่วง) เป็น .ics
            </button>
          </div>
        </div>

        {/* Plans List */}
        <div className="grid gap-4 md:grid-cols-2">
          {visiblePlans.map((plan) => {
            const isSelected = selectedIds.includes(plan.id);
            const isRecommended = recommendedIds.includes(plan.id);
            const efficiency = (plan.totalDaysOff / plan.leaveDaysRequired).toFixed(1);

            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-5 transition-all flex flex-col justify-between gap-4 ${
                  isSelected
                    ? "border-[#0F766E] bg-[#F0FDFA]/50 ring-1 ring-[#99F6E4]"
                    : "border-[#E2E8F0] bg-white"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {plan.monthLabel}
                      </span>
                      {isRecommended && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] px-2 py-0.5 text-[11px] font-bold text-[#B45309]">
                          <Sparkles className="h-3 w-3" />
                          แนะนำคุ้มสุด
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-[#0F766E]">
                      คุ้มค่า {efficiency}x
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#1E293B]">
                    {plan.title}
                  </h3>

                  <div className="mt-2.5 space-y-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-[#0F766E] shrink-0" />
                      <span>
                        <strong>ช่วงหยุดยาว:</strong> {plan.dateRangeLabel} (รวม{" "}
                        {plan.totalDaysOff} วัน)
                      </span>
                    </p>
                    <p>
                      <strong>วันที่ต้องลา:</strong> {plan.leaveDatesLabel} (ใช้{" "}
                      {plan.leaveDaysRequired} วันลา)
                    </p>
                    <p>
                      <strong>วันหยุดหลัก:</strong> {plan.holidayName}
                    </p>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                    {plan.note}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5">
                  <button
                    type="button"
                    onClick={() => togglePlan(plan.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#0F766E] text-white"
                        : "border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E]"
                    }`}
                  >
                    {isSelected ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                    {isSelected ? "เลือกไว้ในแผนแล้ว" : "เพิ่มเข้าแผนของฉัน"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadSingle(plan)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    โหลด .ics ช่วงนี้
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

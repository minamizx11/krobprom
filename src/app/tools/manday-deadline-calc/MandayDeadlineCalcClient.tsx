"use client";

import React, { useMemo, useState } from "react";
import { CalendarClock, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateMandayDeadline } from "@/lib/workWave18Calc";

function formatThaiDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("th-TH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function MandayDeadlineCalcClient() {
  const { showToast } = useToast();
  const [totalManDays, setTotalManDays] = useState(20);
  const [teamSize, setTeamSize] = useState(2);
  const [utilizationPercent, setUtilizationPercent] = useState(80);
  const [startDateISO, setStartDateISO] = useState(() => new Date().toISOString().slice(0, 10));
  const [extraHolidays, setExtraHolidays] = useState(1);

  const result = useMemo(
    () =>
      calculateMandayDeadline({
        totalManDays,
        teamSize,
        utilizationPercent,
        startDateISO,
        extraHolidays,
      }),
    [totalManDays, teamSize, utilizationPercent, startDateISO, extraHolidays]
  );

  const effectiveDailyCapacity = Math.max(
    0.1,
    Math.max(1, teamSize) * (Math.max(10, Math.min(100, utilizationPercent)) / 100)
  );

  const handleCopy = async () => {
    const summary = [
      "📅 ประมาณการกำหนดส่งงาน (Man-Day & Deadline)",
      `• ปริมาณงานรวม: ${totalManDays} Man-Days`,
      `• ขนาดทีม: ${teamSize} คน (โฟกัสงาน ${utilizationPercent}% = ${effectiveDailyCapacity.toFixed(2)} Man-Day/วัน)`,
      `• วันเริ่มงาน: ${formatThaiDate(startDateISO)}`,
      `• วันหยุดนักขัตฤกษ์/เผื่อเพิ่ม: ${extraHolidays} วัน`,
      `• วันทำงานสุทธิ: ${result.calendarWorkDays} วันทำงาน (ไม่นับเสาร์-อาทิตย์)`,
      `• คาดว่าจะแล้วเสร็จ: ${formatThaiDate(result.estimatedEndDate)} (${result.estimatedEndDate})`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      showToast("คัดลอกสรุปกำหนดส่งงานแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณ Man-Day และวันส่งมอบงาน (Deadline)"
      description="ประเมินจำนวนวันทำงานและวันส่งมอบจริงจากปริมาณงาน (Man-Day), จำนวนคนในทีม, % เวลาทำงานจริง และวันหยุดนักขัตฤกษ์ (ข้ามเสาร์-อาทิตย์อัตโนมัติ)"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ปริมาณงานรวม (Man-Days)
              </label>
              <input
                type="number"
                min={1}
                step={0.5}
                value={totalManDays}
                onChange={(e) => setTotalManDays(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                จำนวนผู้รับผิดชอบ (คน)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={teamSize}
                onChange={(e) => setTeamSize(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                สัดส่วนเวลาทำงานจริงต่อวัน ({utilizationPercent}%)
              </label>
              <input
                type="range"
                min={20}
                max={100}
                step={5}
                value={utilizationPercent}
                onChange={(e) => setUtilizationPercent(Number(e.target.value))}
                className="w-full accent-[#0F766E]"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                แนะนำ 70–80% เพื่อหักเวลาประชุมและงานแทรกรายวัน
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                วันหยุดนักขัตฤกษ์ / วันเผื่อ (Buffer Days)
              </label>
              <input
                type="number"
                min={0}
                max={60}
                value={extraHolidays}
                onChange={(e) => setExtraHolidays(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                วันเริ่มงาน (Start Date)
              </label>
              <input
                type="date"
                value={startDateISO}
                onChange={(e) => setStartDateISO(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-semibold text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#0F766E]">
            <CalendarClock className="h-5 w-5" />
            <h2 className="text-sm font-bold">ผลประมาณการส่งมอบงาน</h2>
          </div>

          <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-1">
            <p className="text-xs font-semibold text-slate-500">คาดว่าจะแล้วเสร็จ (Estimated Deadline)</p>
            <p className="text-xl font-extrabold text-[#0F766E]">
              {formatThaiDate(result.estimatedEndDate)}
            </p>
            <p className="text-xs text-slate-500">({result.estimatedEndDate})</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] font-semibold text-slate-500">จำนวนวันทำงานสุทธิ</p>
              <p className="text-lg font-extrabold text-[#1E293B]">{result.calendarWorkDays} วัน</p>
              <p className="text-[11px] text-slate-400">ไม่นับเสาร์-อาทิตย์</p>
            </div>
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-3">
              <p className="text-[11px] font-semibold text-slate-500">กำลังผลิตทีม/วัน</p>
              <p className="text-lg font-extrabold text-[#1E293B]">
                {effectiveDailyCapacity.toFixed(2)} MD
              </p>
              <p className="text-[11px] text-slate-400">Man-Day ต่อวัน</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกสรุปแผนส่งมอบงาน
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

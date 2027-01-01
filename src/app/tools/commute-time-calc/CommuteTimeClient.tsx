"use client";

import React, { useMemo, useState } from "react";
import { AlarmClock, Bus } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateMorningCommute } from "@/lib/studentWave14Calc";

export function CommuteTimeClient() {
  const [classTime, setClassTime] = useState("09:00");
  const [travelMinutes, setTravelMinutes] = useState(40);
  const [bufferMinutes, setBufferMinutes] = useState(15);
  const [prepMinutes, setPrepMinutes] = useState(45);

  const res = useMemo(
    () => calculateMorningCommute(classTime, travelMinutes, bufferMinutes, prepMinutes),
    [classTime, travelMinutes, bufferMinutes, prepMinutes]
  );

  return (
    <ToolShell
      categoryLabel="เครื่องมือทั่วไป"
      title="คำนวณเวลาตื่น & ออกจากบ้านไปเรียน (Commute Planner)"
      description="คำนวณย้อนกลับจากเวลาเข้าเรียนหรือเวลาเริ่มสอบ เพื่อรู้เวลาตื่นนอนและเวลาออกจากหอ/บ้านแบบไม่สาย"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              เวลาเข้าเรียน / เวลาเริ่มสอบ
            </label>
            <input
              type="time"
              value={classTime}
              onChange={(e) => setClassTime(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-lg font-bold text-[#1E293B]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เวลาเดินทาง (นาที)
              </label>
              <input
                type="number"
                min={0}
                max={300}
                value={travelMinutes}
                onChange={(e) => setTravelMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เผื่อรถติด/เดินเข้าตึก (นาที)
              </label>
              <input
                type="number"
                min={0}
                max={120}
                value={bufferMinutes}
                onChange={(e) => setBufferMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                อาบน้ำ-แต่งตัว-กินข้าว (นาที)
              </label>
              <input
                type="number"
                min={0}
                max={180}
                value={prepMinutes}
                onChange={(e) => setPrepMinutes(Number(e.target.value))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-base font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: "เรียนเช้า 08:00 (เด็กหอใกล้ ม.)", c: "08:00", t: 15, b: 10, p: 35 },
              { label: "เรียน 09:00 (รถเมล์/BTS)", c: "09:00", t: 45, b: 15, p: 45 },
              { label: "วันสอบ 08:30 (เผื่อเวลาพิเศษ)", c: "08:30", t: 50, b: 30, p: 50 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setClassTime(p.c);
                  setTravelMinutes(p.t);
                  setBufferMinutes(p.b);
                  setPrepMinutes(p.p);
                }}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#B45309]">
              <AlarmClock className="h-4 w-4" />
              เวลาควรตั้งนาฬิกาปลุก
            </div>
            <div className="my-3 text-4xl font-extrabold text-[#1E293B]">{res.wakeUpTime} น.</div>
            <div className="text-xs text-slate-600">
              รวมเวลาเตรียมตัว + เดินทางทั้งหมด {res.totalPrepMinutes} นาที
            </div>
          </div>

          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#0F766E]">
              <Bus className="h-4 w-4" />
              เวลาต้องออกจากบ้าน / หอ
            </div>
            <div className="my-3 text-4xl font-extrabold text-[#1E293B]">{res.leaveTime} น.</div>
            <div className="text-xs text-slate-600">
              เพื่อไปถึงก่อนเวลาเข้าเรียน {classTime} น. พร้อมเวลาเผื่อ {bufferMinutes} นาที
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

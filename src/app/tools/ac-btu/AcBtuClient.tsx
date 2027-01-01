"use client";

import React, { useMemo, useState } from "react";
import { Wind, CheckCircle2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateAcBtu, type AcRoomFactor } from "@/lib/autoHomeCalc";

const ROOM_FACTORS: { factor: AcRoomFactor; label: string; sub: string }[] = [
  { factor: 700, label: "ห้องนอน / ไม่โดนแดด (700)", sub: "เปิดกลางคืนเป็นหลัก ฝ้าไม่ร้อน" },
  { factor: 800, label: "ห้องรับแขก / โดนแดดปานกลาง (800)", sub: "ใช้งานกลางวัน-เย็น มีกระจกบางส่วน" },
  { factor: 950, label: "โดนแดดจัดทิศตะวันตก / ห้องใต้หลังคา (950)", sub: "กระจกเยอะหรือความร้อนสะสมสูง" },
];

export function AcBtuClient() {
  const [widthM, setWidthM] = useState<string>("4");
  const [lengthM, setLengthM] = useState<string>("5");
  const [ceilingM, setCeilingM] = useState<string>("2.7");
  const [roomFactor, setRoomFactor] = useState<AcRoomFactor>(800);
  const [occupants, setOccupants] = useState<number>(2);

  const res = useMemo(
    () =>
      calculateAcBtu({
        widthM: Number(widthM) || 0,
        lengthM: Number(lengthM) || 0,
        ceilingHeightM: Number(ceilingM) || 2.7,
        roomFactor,
        occupants,
      }),
    [widthM, lengthM, ceilingM, roomFactor, occupants]
  );

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="คำนวณขนาดแอร์ (BTU)"
      description="คำนวณขนาด BTU ที่พอดีกับพื้นที่ห้อง ความสูงฝ้าเพดาน ทิศทางรับแดด และจำนวนคนในห้อง เพื่อไม่ให้แอร์ทำงานหนักเกินไปหรือซื้อขนาดใหญ่เกินจำเป็น"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Wind className="h-4 w-4 text-[#0F766E]" />
              <h2 className="text-base font-bold text-[#1E293B]">
                ขนาดห้องและสภาพการใช้งาน
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  กว้าง (เมตร)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={widthM}
                  onChange={(e) => setWidthM(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ยาว (เมตร)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={lengthM}
                  onChange={(e) => setLengthM(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  สูงฝ้า (เมตร)
                </label>
                <input
                  type="number"
                  min={2}
                  step={0.1}
                  value={ceilingM}
                  onChange={(e) => setCeilingM(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-600">
                ประเภทห้อง / ระดับความร้อน
              </span>
              {ROOM_FACTORS.map((item) => (
                <button
                  key={item.factor}
                  type="button"
                  onClick={() => setRoomFactor(item.factor)}
                  className={`w-full rounded-xl border p-3 text-left cursor-pointer ${
                    roomFactor === item.factor
                      ? "border-[#0F766E] bg-[#F0FDFA]"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  <p
                    className={`text-xs font-bold ${
                      roomFactor === item.factor ? "text-[#0F766E]" : "text-[#1E293B]"
                    }`}
                  >
                    {item.label}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
                </button>
              ))}
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                <label htmlFor="ac-occ">จำนวนคนในห้องโดยเฉลี่ย</label>
                <span className="text-[#0F766E]">{occupants} คน</span>
              </div>
              <input
                id="ac-occ"
                type="range"
                min={1}
                max={12}
                value={occupants}
                onChange={(e) => setOccupants(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-5">
            <div className="rounded-2xl bg-[#0F766E] p-6 text-white text-center">
              <p className="text-xs text-[#CCFBF1]">ขนาดแอร์มาตรฐานที่แนะนำ</p>
              <p className="mt-1 text-4xl font-bold">
                {res.recommendedBtu.toLocaleString("th-TH")} BTU
              </p>
              <p className="mt-2 text-xs text-[#CCFBF1]">
                ค่าคำนวณจริง: {res.calculatedBtu.toLocaleString("th-TH")} BTU • พื้นที่{" "}
                {res.areaSqm.toFixed(1)} ตร.ม.
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#99F6E4] p-4 space-y-2 text-xs text-slate-600">
              <p className="font-bold text-[#115E59] flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#0F766E]" />
                ทิปส์เลือกซื้อแอร์ให้ประหยัดไฟ
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  แอร์ Inverter สามารถเลือกเผื่อขนาดขึ้น 1 ระดับได้เล็กน้อยเพื่อความเย็นเร็วและรอบคอมเพรสเซอร์ต่ำ
                </li>
                <li>
                  สังเกตค่า SEER บนฉลากประหยัดไฟเบอร์ 5 (ดาวมากยิ่งประหยัดไฟระยะยาว)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

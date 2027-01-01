"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  calculateRoommateSplit,
  type RoommateEntry,
} from "@/lib/studentWave14Calc";

export function RoommateSplitClient() {
  const { showToast } = useToast();
  const [rent, setRent] = useState(5000);
  const [electric, setElectric] = useState(1100);
  const [water, setWater] = useState(200);
  const [internet, setInternet] = useState(300);
  const [roommates, setRoommates] = useState<RoommateEntry[]>([
    { id: "r1", name: "เรา", weight: 1 },
    { id: "r2", name: "รูมเมท 1", weight: 1 },
  ]);

  const totalExpense = rent + electric + water + internet;
  const result = useMemo(
    () => calculateRoommateSplit(totalExpense, roommates),
    [totalExpense, roommates]
  );

  const handleCopy = async () => {
    const lines = [
      `สรุปหารค่าหอพักประจำเดือน (รวม ฿${totalExpense.toLocaleString("th-TH")})`,
      `- ค่าห้อง ฿${rent.toLocaleString()} | ค่าไฟ ฿${electric.toLocaleString()} | ค่าน้ำ ฿${water.toLocaleString()} | เน็ต/อื่นๆ ฿${internet.toLocaleString()}`,
      ...result.shares.map(
        (s) => `• ${s.name} (${s.percent}%): ฿${s.amount.toLocaleString("th-TH", { minimumFractionDigits: 2 })}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปยอดโอนส่งรูมเมทแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & วางแผนชีวิต"
      title="หารค่าหอพัก-ค่าน้ำไฟกับรูมเมท"
      description="รวมบิลค่าห้อง ค่าน้ำ ค่าไฟ ค่าอินเทอร์เน็ต แล้วหารเท่ากันหรือปรับสัดส่วนตามขนาดห้อง/จำนวนวันที่อยู่จริง พร้อมคัดลอกส่งแชท"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-[#0F766E] mb-3">ค่าใช้จ่ายรวมประจำเดือน (บาท)</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "ค่าเช่าห้อง", val: rent, set: setRent },
                { label: "ค่าไฟฟ้า", val: electric, set: setElectric },
                { label: "ค่าน้ำประปา", val: water, set: setWater },
                { label: "ค่าเน็ต / ส่วนกลาง", val: internet, set: setInternet },
              ].map((item) => (
                <div key={item.label}>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">{item.label}</label>
                  <input type="number" min={0} value={item.val} onChange={(e) => item.set(Number(e.target.value))} className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-bold text-[#1E293B]" />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0F766E]">รายชื่อและสัดส่วน (1 = เท่ากัน)</h2>
              <button
                type="button"
                onClick={() =>
                  setRoommates((p) => [
                    ...p,
                    { id: `r-${Date.now()}`, name: `รูมเมท ${p.length}`, weight: 1 },
                  ])
                }
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มคน
              </button>
            </div>
            {roommates.map((r) => (
              <div key={r.id} className="flex items-center gap-2">
                <input
                  type="text"
                  value={r.name}
                  onChange={(e) =>
                    setRoommates((prev) =>
                      prev.map((x) => (x.id === r.id ? { ...x, name: e.target.value } : x))
                    )
                  }
                  className="flex-1 rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
                />
                <input
                  type="number"
                  min={0.1}
                  step={0.1}
                  value={r.weight}
                  onChange={(e) =>
                    setRoommates((prev) =>
                      prev.map((x) =>
                        x.id === r.id ? { ...x, weight: Math.max(0.1, Number(e.target.value)) } : x
                      )
                    )
                  }
                  className="w-24 rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-center text-[#1E293B]"
                />
                <button
                  type="button"
                  disabled={roommates.length <= 1}
                  onClick={() => setRoommates((p) => p.filter((x) => x.id !== r.id))}
                  aria-label="ลบคน"
                  className="p-2 text-slate-400 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
            <div className="text-xs font-bold text-[#0F766E]">ยอดรวมทั้งหมด</div>
            <div className="mt-1 text-3xl font-extrabold text-[#115E59]">
              ฿{totalExpense.toLocaleString("th-TH")}
            </div>
            <button type="button" onClick={handleCopy} className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer">
              <Copy className="h-3.5 w-3.5" />
              คัดลอกสรุปส่งแชท
            </button>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white divide-y divide-[#E2E8F0] shadow-xs">
            {result.shares.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-4">
                <div>
                  <div className="text-sm font-bold text-[#1E293B]">{s.name}</div>
                  <div className="text-xs text-slate-500">สัดส่วน {s.percent}%</div>
                </div>
                <div className="text-lg font-extrabold text-[#0F766E]">
                  ฿{s.amount.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

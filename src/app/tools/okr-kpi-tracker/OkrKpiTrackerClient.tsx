"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, Target, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { calculateOkrProgress, type KeyResultItem } from "@/lib/workWave18Calc";

const INITIAL_KRS: KeyResultItem[] = [
  { id: "kr1", title: "เพิ่มยอดผู้ใช้งานประจำเดือน (MAU)", current: 7500, target: 10000, unit: "คน" },
  { id: "kr2", title: "ลดเวลาตอบกลับลูกค้าเฉลี่ย (SLA)", current: 18, target: 20, unit: "คะแนน" },
  { id: "kr3", title: "ปิดดีลลูกค้าองค์กรใหม่ในไตรมาส", current: 4, target: 10, unit: "ราย" },
];

export function OkrKpiTrackerClient() {
  const { showToast } = useToast();
  const [objective, setObjective] = useState("ยกระดับการเติบโตและคุณภาพบริการลูกค้าในไตรมาสนี้");
  const [period, setPeriod] = useState("Q2 / 2027");
  const [items, setItems] = useState<KeyResultItem[]>(INITIAL_KRS);

  const summary = useMemo(() => calculateOkrProgress(items), [items]);

  const addKr = () => {
    setItems((prev) => [
      ...prev,
      { id: `${Date.now()}`, title: `Key Result ที่ ${prev.length + 1}`, current: 0, target: 100, unit: "%" },
    ]);
  };

  const handleCopy = async () => {
    const lines = [
      `🎯 สรุปความคืบหน้า OKR / KPI (${period})`,
      `Objective: ${objective}`,
      `ความคืบหน้ารวม: ${summary.overallPercent}% — ${summary.statusLabel}`,
      ``,
      `Key Results:`,
      ...summary.items.map(
        (kr, idx) => `${idx + 1}. ${kr.title}: ${kr.current}/${kr.target} ${kr.unit} (${kr.percent}%)`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุป OKR / KPI แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const statusColor =
    summary.overallPercent >= 70
      ? "text-[#0F766E] bg-[#F0FDFA] border-[#99F6E4]"
      : summary.overallPercent >= 40
      ? "text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]"
      : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ติดตามความคืบหน้า KPI / OKR"
      description="ตั้ง Objective และ Key Results พร้อมกรอกค่าปัจจุบันเทียบเป้าหมาย คำนวณเปอร์เซ็นต์ความสำเร็จและสถานะ On Track / At Risk อัตโนมัติ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-9">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                เป้าหมายหลัก (Objective)
              </label>
              <input
                type="text"
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">รอบไตรมาส</label>
              <input
                type="text"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-bold text-slate-600">Key Results ({items.length} ตัวชี้วัด)</span>
            <button
              type="button"
              onClick={addKr}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่ม KR / KPI
            </button>
          </div>

          <div className="space-y-3">
            {summary.items.map((kr) => (
              <div
                key={kr.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 space-y-2.5"
              >
                <div className="grid grid-cols-12 gap-2 items-end">
                  <div className="col-span-12 sm:col-span-5">
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ชื่อตัวชี้วัด</label>
                    <input
                      type="text"
                      value={kr.title}
                      onChange={(e) =>
                        setItems((p) => p.map((x) => (x.id === kr.id ? { ...x, title: e.target.value } : x)))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">ทำได้จริง</label>
                    <input
                      type="number"
                      min={0}
                      value={kr.current}
                      onChange={(e) =>
                        setItems((p) =>
                          p.map((x) => (x.id === kr.id ? { ...x, current: Number(e.target.value) || 0 } : x))
                        )
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm font-bold text-[#1E293B]"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">เป้าหมาย</label>
                    <input
                      type="number"
                      min={1}
                      value={kr.target}
                      onChange={(e) =>
                        setItems((p) =>
                          p.map((x) =>
                            x.id === kr.id ? { ...x, target: Math.max(1, Number(e.target.value) || 1) } : x
                          )
                        )
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm font-bold text-[#1E293B]"
                    />
                  </div>
                  <div className="col-span-3 sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">หน่วย</label>
                    <input
                      type="text"
                      value={kr.unit}
                      onChange={(e) =>
                        setItems((p) => p.map((x) => (x.id === kr.id ? { ...x, unit: e.target.value } : x)))
                      }
                      className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                    />
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setItems((p) => p.filter((x) => x.id !== kr.id))}
                      className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                      aria-label="ลบตัวชี้วัด"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F766E] transition-all"
                      style={{ width: `${kr.percent}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-[#0F766E] w-12 text-right">{kr.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className={`rounded-2xl border p-5 space-y-3 ${statusColor}`}>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              <h2 className="text-sm font-bold">ภาพรวมความสำเร็จ ({period})</h2>
            </div>
            <p className="text-4xl font-extrabold">{summary.overallPercent}%</p>
            <p className="text-xs font-semibold">{summary.statusLabel}</p>
            <div className="h-2.5 w-full rounded-full bg-white/70 overflow-hidden">
              <div
                className="h-full rounded-full bg-current transition-all"
                style={{ width: `${summary.overallPercent}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            คัดลอกรายงานสรุป OKR / KPI
          </button>
        </div>
      </div>
    </ToolShell>
  );
}

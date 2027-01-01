"use client";

import React, { useMemo, useState } from "react";
import { Copy, Plus, Trash2, Trophy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  scoreDecisionMatrix,
  type DecisionCriterion,
  type DecisionOption,
} from "@/lib/workWave20Calc";

const INITIAL_CRITERIA: DecisionCriterion[] = [
  { id: "c1", name: "ความคุ้มค่า / งบประมาณ", weight: 5 },
  { id: "c2", name: "ทำเล / ความสะดวกเดินทาง", weight: 4 },
  { id: "c3", name: "โอกาสเติบโต / คุณภาพระยะยาว", weight: 5 },
];

const INITIAL_OPTIONS: DecisionOption[] = [
  { id: "o1", name: "ตัวเลือก A", scores: { c1: 8, c2: 6, c3: 9 } },
  { id: "o2", name: "ตัวเลือก B", scores: { c1: 7, c2: 9, c3: 7 } },
  { id: "o3", name: "ตัวเลือก C", scores: { c1: 9, c2: 5, c3: 6 } },
];

export function WeightedDecisionMatrixClient() {
  const { showToast } = useToast();
  const [topic, setTopic] = useState("เปรียบเทียบตัวเลือกสำคัญ");
  const [criteria, setCriteria] = useState<DecisionCriterion[]>(INITIAL_CRITERIA);
  const [options, setOptions] = useState<DecisionOption[]>(INITIAL_OPTIONS);

  const ranked = useMemo(() => scoreDecisionMatrix(criteria, options), [criteria, options]);

  const addCriterion = () => {
    const id = `c${Date.now()}`;
    setCriteria((p) => [...p, { id, name: `เกณฑ์ที่ ${p.length + 1}`, weight: 3 }]);
  };

  const addOption = () => {
    const id = `o${Date.now()}`;
    setOptions((p) => [...p, { id, name: `ตัวเลือก ${p.length + 1}`, scores: {} }]);
  };

  const handleCopy = async () => {
    const lines = [
      `🏆 สรุปตารางตัดสินใจ: ${topic}`,
      ...ranked.map((r, idx) => `อันดับ ${idx + 1}: ${r.name} — คะแนนถ่วงน้ำหนัก ${r.weightedScore} / 10`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปอันดับตัวเลือกแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ตารางตัดสินใจแบบถ่วงน้ำหนัก (Weighted Decision Matrix)"
      description="เปรียบเทียบตัวเลือกสำคัญ (เช่น งานใหม่ บ้าน รถ คู่ค้า) ด้วยเกณฑ์ที่กำหนดน้ำหนักเอง (1–10) แล้วสรุปผู้ชนะอัตโนมัติ"
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs font-semibold text-slate-600 mb-1">เรื่องที่กำลังตัดสินใจ</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={addCriterion}
                className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#1E293B] hover:bg-slate-50 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มเกณฑ์
              </button>
              <button
                type="button"
                onClick={addOption}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มตัวเลือก
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-y border-[#E2E8F0]">
                  <th className="py-2.5 px-2 text-left w-48">เกณฑ์ตัดสินใจ</th>
                  <th className="py-2.5 px-2 text-center w-20">น้ำหนัก (1–10)</th>
                  {options.map((opt) => (
                    <th key={opt.id} className="py-2.5 px-2 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <input
                          type="text"
                          value={opt.name}
                          onChange={(e) =>
                            setOptions((p) =>
                              p.map((x) => (x.id === opt.id ? { ...x, name: e.target.value } : x))
                            )
                          }
                          className="w-24 rounded border border-slate-200 bg-white px-1.5 py-1 text-center font-bold text-[#1E293B]"
                        />
                        {options.length > 2 && (
                          <button
                            type="button"
                            onClick={() => setOptions((p) => p.filter((x) => x.id !== opt.id))}
                            className="text-slate-400 hover:text-rose-600 cursor-pointer"
                            aria-label="ลบตัวเลือก"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </th>
                  ))}
                  <th className="w-8" />
                </tr>
              </thead>
              <tbody>
                {criteria.map((c) => (
                  <tr key={c.id} className="border-b border-slate-100">
                    <td className="py-2 px-2">
                      <input
                        type="text"
                        value={c.name}
                        onChange={(e) =>
                          setCriteria((p) =>
                            p.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x))
                          )
                        }
                        className="w-full rounded border border-slate-200 px-2 py-1 text-[#1E293B]"
                      />
                    </td>
                    <td className="py-2 px-2 text-center">
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={c.weight}
                        onChange={(e) =>
                          setCriteria((p) =>
                            p.map((x) =>
                              x.id === c.id
                                ? { ...x, weight: Math.max(1, Math.min(10, Number(e.target.value) || 1)) }
                                : x
                            )
                          )
                        }
                        className="w-14 rounded border border-slate-200 px-1.5 py-1 text-center font-bold text-[#0F766E]"
                      />
                    </td>
                    {options.map((opt) => (
                      <td key={opt.id} className="py-2 px-2 text-center">
                        <input
                          type="number"
                          min={0}
                          max={10}
                          value={opt.scores[c.id] ?? 5}
                          onChange={(e) => {
                            const val = Math.max(0, Math.min(10, Number(e.target.value) || 0));
                            setOptions((p) =>
                              p.map((x) =>
                                x.id === opt.id ? { ...x, scores: { ...x.scores, [c.id]: val } } : x
                              )
                            );
                          }}
                          className="w-16 rounded border border-slate-200 px-1.5 py-1 text-center font-semibold"
                        />
                      </td>
                    ))}
                    <td className="py-2 px-1 text-right">
                      {criteria.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setCriteria((p) => p.filter((x) => x.id !== c.id))}
                          className="text-slate-400 hover:text-rose-600 cursor-pointer"
                          aria-label="ลบเกณฑ์"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#0F766E] flex items-center gap-1.5">
              <Trophy className="h-4 w-4" />
              สรุปอันดับคะแนนถ่วงน้ำหนัก (เต็ม 10)
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกสรุปผล
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {ranked.map((r, idx) => (
              <div
                key={r.id}
                className={`rounded-xl border p-3.5 bg-white ${
                  idx === 0 ? "border-[#0F766E] ring-1 ring-[#0F766E]/20" : "border-slate-200"
                }`}
              >
                <p className="text-[11px] font-bold text-slate-500">
                  อันดับ {idx + 1} {idx === 0 ? "🏆 แนะนำสูงสุด" : ""}
                </p>
                <p className="text-base font-bold text-[#1E293B] mt-0.5">{r.name}</p>
                <p className="text-2xl font-extrabold text-[#0F766E] mt-1">{r.weightedScore} / 10</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

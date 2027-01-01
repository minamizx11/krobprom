"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Award, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateTcasScore } from "@/lib/textStudyCalc";

interface SubjectRow {
  id: number;
  name: string;
  score: number;
  maxScore: number;
  weightPct: number;
}

const PRESETS: Array<{ label: string; rows: Omit<SubjectRow, "id">[] }> = [
  {
    label: "วิศวะ (TGAT + TPAT3 + A-Level)",
    rows: [
      { name: "TGAT ความถนัดทั่วไป", score: 72, maxScore: 100, weightPct: 20 },
      { name: "TPAT3 วิทยาศาสตร์ฯ วิศวะ", score: 68, maxScore: 100, weightPct: 30 },
      { name: "A-Level คณิตศาสตร์ 1", score: 60, maxScore: 100, weightPct: 25 },
      { name: "A-Level ฟิสิกส์", score: 58, maxScore: 100, weightPct: 25 },
    ],
  },
  {
    label: "บริหาร / เศรษฐศาสตร์",
    rows: [
      { name: "TGAT ความถนัดทั่วไป", score: 75, maxScore: 100, weightPct: 40 },
      { name: "A-Level คณิตศาสตร์ 1", score: 65, maxScore: 100, weightPct: 40 },
      { name: "A-Level ภาษาอังกฤษ", score: 78, maxScore: 100, weightPct: 20 },
    ],
  },
  {
    label: "มนุษยศาสตร์ / อักษรฯ",
    rows: [
      { name: "TGAT ความถนัดทั่วไป", score: 80, maxScore: 100, weightPct: 25 },
      { name: "A-Level ภาษาอังกฤษ", score: 82, maxScore: 100, weightPct: 50 },
      { name: "A-Level ภาษาไทย", score: 76, maxScore: 100, weightPct: 25 },
    ],
  },
];

export function TcasScoreCalcClient() {
  const [rows, setRows] = useState<SubjectRow[]>(
    PRESETS[0].rows.map((r, i) => ({ ...r, id: i + 1 }))
  );

  const result = useMemo(() => calculateTcasScore(rows), [rows]);

  const applyPreset = (idx: number) => {
    setRows(PRESETS[idx].rows.map((r, i) => ({ ...r, id: i + 1 })));
  };

  const addRow = () => {
    const nextId = Math.max(0, ...rows.map((r) => r.id)) + 1;
    setRows([
      ...rows,
      { id: nextId, name: "A-Level วิชาเพิ่มเติม", score: 60, maxScore: 100, weightPct: 10 },
    ]);
  };

  const removeRow = (id: number) => {
    if (rows.length <= 1) return;
    setRows(rows.filter((r) => r.id !== id));
  };

  const updateRow = (id: number, patch: Partial<SubjectRow>) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณคะแนนสอบ TCAS (TGAT / TPAT / A-Level)"
      description="กรอกคะแนนดิบและค่าน้ำหนัก % ของแต่ละวิชาเพื่อคำนวณคะแนนรวมเต็ม 100 พร้อมตรวจสอบค่าน้ำหนักอัตโนมัติ"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            พรีเซ็ตยอดฮิต:
          </span>
          {PRESETS.map((p, i) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(i)}
              className="rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  รายวิชาและค่าน้ำหนัก (%)
                </h2>
              </div>
              <button
                type="button"
                onClick={addRow}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มวิชา
              </button>
            </div>

            <div className="space-y-2.5">
              {rows.map((r, idx) => (
                <div
                  key={r.id}
                  className="grid grid-cols-12 items-end gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <div className="col-span-12 sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      ชื่อวิชา
                    </label>
                    <input
                      type="text"
                      value={r.name}
                      onChange={(e) => updateRow(r.id, { name: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      คะแนนที่ได้
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={0.5}
                      value={r.score}
                      onChange={(e) =>
                        updateRow(r.id, { score: Math.max(0, Number(e.target.value)) })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      คะแนนเต็ม
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={r.maxScore}
                      onChange={(e) =>
                        updateRow(r.id, {
                          maxScore: Math.max(1, Number(e.target.value)),
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="col-span-4 sm:col-span-2">
                    <label className="mb-1 block text-[11px] font-medium text-slate-500">
                      น้ำหนัก (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={r.weightPct}
                      onChange={(e) =>
                        updateRow(r.id, {
                          weightPct: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div className="col-span-10 text-right sm:col-span-1">
                    <div className="text-[10px] text-slate-400">สุทธิ</div>
                    <div className="font-mono text-xs font-bold text-teal-700 dark:text-teal-400">
                      {result.breakdown[idx]?.weightedScore.toFixed(2)}
                    </div>
                  </div>
                  <div className="col-span-2 flex justify-end sm:col-span-1">
                    <button
                      type="button"
                      onClick={() => removeRow(r.id)}
                      disabled={rows.length <= 1}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-red-600 disabled:opacity-30 dark:hover:bg-slate-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                คะแนนรวม TCAS สุทธิ (เต็ม 100)
              </div>
              <div className="mt-1 text-4xl font-bold text-teal-900 dark:text-teal-100">
                {result.totalScore.toFixed(3)}
              </div>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                ผลรวมค่าน้ำหนักปัจจุบัน:{" "}
                <span
                  className={`font-bold ${
                    result.isValidWeight
                      ? "text-teal-700 dark:text-teal-400"
                      : "text-amber-700 dark:text-amber-400"
                  }`}
                >
                  {result.totalWeightPct}%
                </span>
              </div>
            </div>

            {!result.isValidWeight && (
              <div className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  ผลรวมค่าน้ำหนักยังไม่เท่ากับ 100% (ปัจจุบัน {result.totalWeightPct}%)
                  กรุณาปรับน้ำหนักของแต่ละวิชาให้รวมกันได้ 100%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

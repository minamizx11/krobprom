"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2, Copy, CheckCircle2, XCircle } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  calculateIoc,
  type IocQuestionInput,
  type IocRating,
} from "@/lib/studentWave12Calc";

const INITIAL_ITEMS: IocQuestionInput[] = [
  { id: "q1", label: "ข้อที่ 1 ความชัดเจนของคำถาม", ratings: [1, 1, 1] },
  { id: "q2", label: "ข้อที่ 2 ความสอดคล้องกับวัตถุประสงค์", ratings: [1, 1, 0] },
  { id: "q3", label: "ข้อที่ 3 ความเหมาะสมของภาษาที่ใช้", ratings: [1, 0, 0] },
];

export function IocCalcClient() {
  const { showToast } = useToast();
  const [expertCount, setExpertCount] = useState(3);
  const [threshold, setThreshold] = useState(0.5);
  const [items, setItems] = useState<IocQuestionInput[]>(INITIAL_ITEMS);

  const handleExpertCountChange = (count: number) => {
    setExpertCount(count);
    setItems((prev) =>
      prev.map((item) => {
        const next = [...item.ratings];
        while (next.length < count) next.push(1);
        return { ...item, ratings: next.slice(0, count) };
      })
    );
  };

  const handleRatingChange = (id: string, expertIdx: number, val: IocRating) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = [...item.ratings];
        next[expertIdx] = val;
        return { ...item, ratings: next };
      })
    );
  };

  const handleAddRow = () => {
    const nextNum = items.length + 1;
    setItems((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}-${nextNum}`,
        label: `ข้อที่ ${nextNum}`,
        ratings: Array.from({ length: expertCount }, () => 1 as IocRating),
      },
    ]);
  };

  const handleRemoveRow = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const summary = useMemo(
    () => calculateIoc(items, threshold),
    [items, threshold]
  );

  const handleCopySummary = async () => {
    const lines = [
      `สรุปผลค่าดัชนีความสอดคล้อง (IOC) — ผู้เชี่ยวชาญ ${expertCount} ท่าน (เกณฑ์ผ่าน ≥ ${threshold.toFixed(2)})`,
      ...summary.items.map(
        (r, i) =>
          `${i + 1}. ${r.label} | ผลรวม = ${r.sum} | IOC = ${r.ioc.toFixed(2)} | ${r.statusLabel}`
      ),
      `ค่าเฉลี่ย IOC รวม = ${summary.averageIoc.toFixed(2)} (ผ่าน ${summary.passedCount}/${summary.items.length} ข้อ)`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกตารางสรุปค่า IOC แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้ กรุณาลองใหม่", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณค่า IOC แบบสอบถามงานวิจัย"
      description="กรอกคะแนนประเมินจากผู้เชี่ยวชาญ (+1 = แน่ใจว่าสอดคล้อง, 0 = ไม่แน่ใจ, -1 = ไม่สอดคล้อง) เพื่อคำนวณค่า IOC (Index of Item-Objective Congruence) รายข้อสำหรับบทที่ 3 งานวิจัย"
      disclaimer="เกณฑ์มาตรฐานทั่วไปในงานวิจัยไทยมักกำหนดให้ค่า IOC ≥ 0.50 ถือว่าข้อคำถามผ่านเกณฑ์ (บางสถาบันอาจกำหนด ≥ 0.60 หรือ 0.67) ควรยึดตามคู่มือวิทยานิพนธ์ของสถาบันคุณ"
    >
      <div className="space-y-6">
        {/* Controls */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                จำนวนผู้เชี่ยวชาญ (ท่าน)
              </label>
              <div className="flex gap-1.5">
                {[3, 5, 7].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => handleExpertCountChange(n)}
                    className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      expertCount === n
                        ? "bg-[#0F766E] text-white"
                        : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 hover:border-[#99F6E4]"
                    }`}
                  >
                    {n} ท่าน
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                เกณฑ์ผ่าน (IOC ≥)
              </label>
              <select
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm font-semibold text-[#1E293B]"
              >
                <option value={0.5}>0.50 (มาตรฐานทั่วไป)</option>
                <option value={0.6}>0.60 (เข้มงวดปานกลาง)</option>
                <option value={0.67}>0.67 (เข้มงวดสูง)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAddRow}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              เพิ่มข้อคำถาม
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2 text-sm font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              คัดลอกสรุป
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5">
            <div className="text-xs font-semibold text-[#0F766E]">ค่าเฉลี่ย IOC รวม</div>
            <div className="mt-1 text-3xl font-bold text-[#115E59]">
              {summary.averageIoc.toFixed(2)}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">ผ่านเกณฑ์ (≥ {threshold.toFixed(2)})</div>
            <div className="mt-1 text-3xl font-bold text-emerald-600">
              {summary.passedCount} ข้อ
            </div>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">ควรปรับปรุง / ตัดออก</div>
            <div className="mt-1 text-3xl font-bold text-[#D97706]">
              {summary.failedCount} ข้อ
            </div>
          </div>
        </div>

        {/* Matrix Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-bold text-slate-600">
              <tr>
                <th className="px-4 py-3">ข้อคำถาม</th>
                {Array.from({ length: expertCount }).map((_, idx) => (
                  <th key={idx} className="px-2 py-3 text-center">
                    ผู้เชี่ยวชาญ {idx + 1}
                  </th>
                ))}
                <th className="px-3 py-3 text-center">ผลรวม</th>
                <th className="px-3 py-3 text-center">ค่า IOC</th>
                <th className="px-3 py-3 text-center">ผลประเมิน</th>
                <th className="px-3 py-3 text-right">ลบ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {items.map((item, rowIdx) => {
                const res = summary.items[rowIdx];
                return (
                  <tr key={item.id} className="hover:bg-[#F8FAFC]/60">
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((q) =>
                              q.id === item.id ? { ...q, label: e.target.value } : q
                            )
                          )
                        }
                        className="w-full min-w-[180px] rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-sm text-[#1E293B]"
                      />
                    </td>
                    {item.ratings.map((rating, expertIdx) => (
                      <td key={expertIdx} className="px-2 py-3 text-center">
                        <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                          {([-1, 0, 1] as IocRating[]).map((val) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => handleRatingChange(item.id, expertIdx, val)}
                              className={`rounded-md px-2 py-1 text-xs font-bold transition-colors cursor-pointer ${
                                rating === val
                                  ? val === 1
                                    ? "bg-[#0F766E] text-white"
                                    : val === 0
                                      ? "bg-[#D97706] text-white"
                                      : "bg-rose-600 text-white"
                                  : "text-slate-500 hover:text-slate-800"
                              }`}
                            >
                              {val > 0 ? "+1" : val}
                            </button>
                          ))}
                        </div>
                      </td>
                    ))}
                    <td className="px-3 py-3 text-center font-semibold text-slate-700">
                      {res?.sum ?? 0}
                    </td>
                    <td className="px-3 py-3 text-center font-bold text-[#0F766E]">
                      {(res?.ioc ?? 0).toFixed(2)}
                    </td>
                    <td className="px-3 py-3 text-center">
                      {res?.passed ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          ผ่านเกณฑ์
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-1 text-xs font-semibold text-[#B45309]">
                          <XCircle className="h-3.5 w-3.5" />
                          ควรปรับปรุง
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleRemoveRow(item.id)}
                        disabled={items.length <= 1}
                        aria-label="ลบข้อคำถาม"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </ToolShell>
  );
}

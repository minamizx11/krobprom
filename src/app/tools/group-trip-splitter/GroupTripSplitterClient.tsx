"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, Copy, Plus, Trash2, Users } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { settleGroupTrip, type TripExpense } from "@/lib/workWave21Calc";

const INITIAL_MEMBERS = ["ต้น", "เมย์", "บอส", "แป้ง"];
const INITIAL_EXPENSES: TripExpense[] = [
  { id: "e1", title: "ค่าที่พักพูลวิลล่า (1 คืน)", payer: "ต้น", amount: 6400 },
  { id: "e2", title: "ค่าน้ำมัน & ทางด่วน", payer: "เมย์", amount: 1800 },
  { id: "e3", title: "อาหารทะเลมื้อเย็น", payer: "บอส", amount: 2600 },
];

export function GroupTripSplitterClient() {
  const { showToast } = useToast();
  const [members, setMembers] = useState<string[]>(INITIAL_MEMBERS);
  const [newMember, setNewMember] = useState("");
  const [expenses, setExpenses] = useState<TripExpense[]>(INITIAL_EXPENSES);

  const settlement = useMemo(() => settleGroupTrip(members, expenses), [members, expenses]);

  const addMember = () => {
    const trimmed = newMember.trim();
    if (!trimmed) return;
    if (members.includes(trimmed)) {
      showToast("มีชื่อสมาชิกนี้ในกลุ่มแล้ว", "warning");
      return;
    }
    setMembers((prev) => [...prev, trimmed]);
    setNewMember("");
  };

  const removeMember = (name: string) => {
    if (members.length <= 2) {
      showToast("ต้องมีสมาชิกอย่างน้อย 2 คน", "warning");
      return;
    }
    setMembers((prev) => prev.filter((m) => m !== name));
  };

  const addExpense = () => {
    setExpenses((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        title: `รายการที่ ${prev.length + 1}`,
        payer: members[0] ?? "",
        amount: 0,
      },
    ]);
  };

  const handleCopy = async () => {
    const lines = [
      "🧳 สรุปหารค่าทริปเที่ยวกลุ่ม",
      `• สมาชิก (${members.length} คน): ${members.join(", ")}`,
      `• ยอดใช้จ่ายรวมทั้งทริป: ฿${settlement.totalSpent.toLocaleString("th-TH")}`,
      `• เฉลี่ยคนละ: ฿${settlement.perPersonShare.toLocaleString("th-TH")}`,
      ``,
      "💸 โอนเคลียร์ยอดแบบสั้นที่สุด:",
      ...(settlement.transfers.length > 0
        ? settlement.transfers.map(
            (t) => `• ${t.from} โอนให้ ${t.to} จำนวน ฿${t.amount.toLocaleString("th-TH")}`
          )
        : ["• ทุกคนจ่ายเท่ากันแล้ว ไม่ต้องโอนเพิ่ม"]),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปโอนเงินส่งลงกลุ่มไลน์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="หารค่าทริปเที่ยวกลุ่ม & สรุปใครโอนให้ใคร"
      description="บันทึกใครสำรองจ่ายค่าอะไรบ้าง ระบบคำนวณยอดเฉลี่ยต่อคนและจับคู่โอนเงินให้น้อยรอบที่สุด พร้อมคัดลอกส่งลงกลุ่มแชต"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#0F766E]" />
              สมาชิกในทริป ({members.length} คน)
            </span>
            <div className="flex gap-2">
              <input
                type="text"
                value={newMember}
                onChange={(e) => setNewMember(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addMember();
                  }
                }}
                placeholder="เพิ่มชื่อเพื่อน..."
                className="rounded-xl border border-[#CBD5E1] px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={addMember}
                className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มคน
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {members.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E]"
              >
                {m}
                <button
                  type="button"
                  onClick={() => removeMember(m)}
                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                  aria-label={`ลบ ${m}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-4">
            <p className="text-xs font-semibold text-slate-600">ยอดใช้จ่ายรวมทั้งทริป</p>
            <p className="text-2xl font-extrabold text-[#0F766E] mt-1">
              ฿{settlement.totalSpent.toLocaleString("th-TH")}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
            <p className="text-xs font-semibold text-slate-600">หารเท่ากันคนละ ({members.length} คน)</p>
            <p className="text-2xl font-extrabold text-[#1E293B] mt-1">
              ฿{settlement.perPersonShare.toLocaleString("th-TH")}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#B45309]">
              สรุปโอนเงินเคลียร์ยอด ({settlement.transfers.length} รายการ)
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-xl bg-[#D97706] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#B45309] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกส่งลงกลุ่มแชต
            </button>
          </div>
          {settlement.transfers.length === 0 ? (
            <p className="text-xs text-slate-600">ทุกคนจ่ายเท่ากันแล้ว หรือยังไม่มีรายการค่าใช้จ่าย</p>
          ) : (
            <div className="space-y-2">
              {settlement.transfers.map((t, idx) => (
                <div
                  key={`${t.from}-${t.to}-${idx}`}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FDE68A] bg-white px-3.5 py-2.5 text-sm"
                >
                  <div className="flex items-center gap-2 font-semibold text-[#1E293B]">
                    <span>{t.from}</span>
                    <ArrowRight className="h-4 w-4 text-[#D97706]" />
                    <span className="text-[#0F766E]">{t.to}</span>
                  </div>
                  <span className="font-extrabold text-[#B45309]">
                    ฿{t.amount.toLocaleString("th-TH")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">รายการที่สำรองจ่าย ({expenses.length})</span>
            <button
              type="button"
              onClick={addExpense}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มรายการจ่าย
            </button>
          </div>

          <div className="space-y-2">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
              >
                <div className="col-span-12 sm:col-span-5">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">รายการ</label>
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) =>
                      setExpenses((p) =>
                        p.map((x) => (x.id === exp.id ? { ...x, title: e.target.value } : x))
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">คนสำรองจ่าย</label>
                  <select
                    value={exp.payer}
                    onChange={(e) =>
                      setExpenses((p) =>
                        p.map((x) => (x.id === exp.id ? { ...x, payer: e.target.value } : x))
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {members.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-0.5">จำนวนเงิน (บาท)</label>
                  <input
                    type="number"
                    min={0}
                    step={50}
                    value={exp.amount}
                    onChange={(e) =>
                      setExpenses((p) =>
                        p.map((x) =>
                          x.id === exp.id ? { ...x, amount: Math.max(0, Number(e.target.value) || 0) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-bold text-[#0F766E]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setExpenses((p) => p.filter((x) => x.id !== exp.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="ลบรายการ"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

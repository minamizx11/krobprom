"use client";

import React, { useMemo, useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateExpenseClaimTotal, type ExpenseLineItem } from "@/lib/workWave18Calc";

const INITIAL_LINES: ExpenseLineItem[] = [
  { id: "1", date: "2027-01-05", category: "ค่าเดินทาง", description: "ค่าเดินทาง BTS ไปพบลูกค้า", amount: 120 },
  { id: "2", date: "2027-01-06", category: "ค่ารับรอง", description: "ค่ากาแฟ/อาหารรับรองลูกค้า", amount: 480 },
];

export function ExpenseClaimMakerClient() {
  const [company, setCompany] = useState("บริษัท ตัวอย่าง จำกัด");
  const [employee, setEmployee] = useState("นายสมชาย ใจดี (แผนกขาย/การตลาด)");
  const [items, setItems] = useState<ExpenseLineItem[]>(INITIAL_LINES);

  const total = useMemo(() => calculateExpenseClaimTotal(items), [items]);
  const fmt = (n: number) => n.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const addLine = () => {
    setItems((p) => [
      ...p,
      { id: String(Date.now()), date: "2027-01-10", category: "ค่าเดินทาง", description: "", amount: 0 },
    ]);
  };

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="สร้างใบเบิกค่าใช้จ่ายบริษัท A4 (Expense Claim Form)"
      description="กรอกรายการค่าใช้จ่ายประจำเดือน รวมยอดอัตโนมัติพร้อมแบบฟอร์มขนาด A4 สั่งพิมพ์หรือ Save as PDF ส่งฝ่ายบัญชี"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4 print:hidden">
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อบริษัท</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ผู้ขอเบิก / แผนก</label>
              <input
                type="text"
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold text-slate-600">รายการเบิก ({items.length})</span>
            <button
              type="button"
              onClick={addLine}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มรายการ
            </button>
          </div>

          <div className="space-y-2.5">
            {items.map((line) => (
              <div key={line.id} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={line.date}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === line.id ? { ...x, date: e.target.value } : x)))
                    }
                    className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                  />
                  <input
                    type="text"
                    value={line.category}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === line.id ? { ...x, category: e.target.value } : x)))
                    }
                    placeholder="หมวดหมู่"
                    className="rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={line.description}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === line.id ? { ...x, description: e.target.value } : x)))
                    }
                    placeholder="รายละเอียดค่าใช้จ่าย"
                    className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    value={line.amount}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x) => (x.id === line.id ? { ...x, amount: Number(e.target.value) } : x))
                      )
                    }
                    className="w-24 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs font-bold text-right"
                  />
                  <button
                    type="button"
                    onClick={() => setItems((p) => (p.length > 1 ? p.filter((x) => x.id !== line.id) : p))}
                    aria-label="ลบรายการ"
                    className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            พิมพ์ใบเบิก A4 / Save as PDF
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="keep-light rounded-2xl border border-[#CBD5E1] bg-white p-8 shadow-sm space-y-6 text-[#111827]">
            <div className="border-b border-slate-200 pb-4 flex justify-between items-start">
              <div>
                <div className="text-lg font-extrabold">{company}</div>
                <div className="text-sm text-slate-600">ผู้ขอเบิก: {employee}</div>
              </div>
              <div className="text-right">
                <div className="text-base font-extrabold text-[#0F766E]">ใบเบิกค่าใช้จ่าย</div>
                <div className="text-xs text-slate-500">EXPENSE CLAIM FORM</div>
              </div>
            </div>

            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-50 text-left">
                  <th className="py-2 px-2">วันที่</th>
                  <th className="py-2 px-2">หมวดหมู่</th>
                  <th className="py-2 px-2">รายละเอียด</th>
                  <th className="py-2 px-2 text-right">จำนวนเงิน (บาท)</th>
                </tr>
              </thead>
              <tbody>
                {items.map((l) => (
                  <tr key={l.id} className="border-b border-slate-100">
                    <td className="py-2 px-2">{l.date}</td>
                    <td className="py-2 px-2">{l.category}</td>
                    <td className="py-2 px-2">{l.description || "-"}</td>
                    <td className="py-2 px-2 text-right font-mono">{fmt(l.amount)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-300 font-bold text-sm">
                  <td colSpan={3} className="py-3 px-2 text-right">รวมยอดขอเบิกสุทธิ</td>
                  <td className="py-3 px-2 text-right font-mono text-[#0F766E]">{fmt(total)} ฿</td>
                </tr>
              </tfoot>
            </table>

            <div className="grid grid-cols-2 gap-8 pt-10 text-center text-xs text-slate-600">
              <div className="space-y-8">
                <div className="border-b border-slate-400 mx-6" />
                <div>ผู้ขอเบิก (วันที่ ____/____/____)</div>
              </div>
              <div className="space-y-8">
                <div className="border-b border-slate-400 mx-6" />
                <div>ผู้อนุมัติ (วันที่ ____/____/____)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

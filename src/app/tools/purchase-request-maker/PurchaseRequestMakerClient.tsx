"use client";

import React, { useMemo, useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculatePrTotals, type PrLineItem } from "@/lib/workWave18Calc";

const INITIAL_PR: PrLineItem[] = [
  { id: "1", name: "จอคอมพิวเตอร์ 27 นิ้ว IPS", qty: 2, unitPrice: 6500 },
  { id: "2", name: "คีย์บอร์ดไร้สายสำหรับทีมพัฒนา", qty: 2, unitPrice: 1200 },
];

export function PurchaseRequestMakerClient() {
  const [company, setCompany] = useState("บริษัท ตัวอย่าง จำกัด");
  const [department, setDepartment] = useState("แผนกเทคโนโลยีสารสนเทศ (IT)");
  const [vendor, setVendor] = useState("ร้านไอทีซัพพลาย จำกัด");
  const [reason, setReason] = useState("จัดซื้ออุปกรณ์ทำงานสำหรับพนักงานใหม่");
  const [includeVat, setIncludeVat] = useState(true);
  const [items, setItems] = useState<PrLineItem[]>(INITIAL_PR);

  const totals = useMemo(() => calculatePrTotals(items, includeVat), [items, includeVat]);
  const fmt = (n: number) => n.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const addLine = () => {
    setItems((p) => [...p, { id: String(Date.now()), name: "", qty: 1, unitPrice: 0 }]);
  };

  return (
    <ToolShell
      categoryLabel="เงิน & ภาษี"
      title="สร้างใบขอซื้อ PR อย่างเป็นทางการ A4 (Purchase Request)"
      description="กรอกรายการขอซื้อ จำนวน และราคาต่อหน่วย คำนวณ VAT 7% อัตโนมัติ พร้อมแบบฟอร์ม A4 สั่งพิมพ์ส่งจัดซื้อ"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3 print:hidden">
          {[
            { label: "ชื่อบริษัท", value: company, set: setCompany },
            { label: "แผนกผู้ขอซื้อ", value: department, set: setDepartment },
            { label: "ผู้ขาย / ร้านค้าที่เสนอ", value: vendor, set: setVendor },
            { label: "วัตถุประสงค์การขอซื้อ", value: reason, set: setReason },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-semibold text-slate-600 mb-1">{f.label}</label>
              <input
                type="text"
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          ))}

          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={includeVat}
              onChange={(e) => setIncludeVat(e.target.checked)}
              className="h-4 w-4 accent-[#0F766E]"
            />
            คำนวณภาษีมูลค่าเพิ่ม (VAT 7%)
          </label>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold text-slate-600">รายการขอซื้อ ({items.length})</span>
            <button
              type="button"
              onClick={addLine}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มรายการ
            </button>
          </div>

          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="grid grid-cols-12 gap-1.5 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) =>
                    setItems((p) => p.map((x) => (x.id === item.id ? { ...x, name: e.target.value } : x)))
                  }
                  placeholder="ชื่อสินค้า/บริการ"
                  className="col-span-6 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs"
                />
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) =>
                    setItems((p) => p.map((x) => (x.id === item.id ? { ...x, qty: Number(e.target.value) } : x)))
                  }
                  className="col-span-2 rounded-lg border border-[#CBD5E1] bg-white px-1.5 py-1.5 text-xs text-center font-bold"
                />
                <input
                  type="number"
                  min={0}
                  value={item.unitPrice}
                  onChange={(e) =>
                    setItems((p) =>
                      p.map((x) => (x.id === item.id ? { ...x, unitPrice: Number(e.target.value) } : x))
                    )
                  }
                  className="col-span-3 rounded-lg border border-[#CBD5E1] bg-white px-2 py-1.5 text-xs text-right font-bold"
                />
                <button
                  type="button"
                  onClick={() => setItems((p) => (p.length > 1 ? p.filter((x) => x.id !== item.id) : p))}
                  aria-label="ลบรายการ"
                  className="col-span-1 flex justify-center text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            พิมพ์ใบขอซื้อ PR / Save PDF
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="keep-light rounded-2xl border border-[#CBD5E1] bg-white p-8 shadow-sm space-y-5 text-[#111827]">
            <div className="border-b border-slate-200 pb-4 flex justify-between items-start">
              <div>
                <div className="text-lg font-extrabold">{company}</div>
                <div className="text-xs text-slate-600">แผนก: {department}</div>
                <div className="text-xs text-slate-600">ผู้ขายที่เสนอ: {vendor}</div>
              </div>
              <div className="text-right">
                <div className="text-base font-extrabold text-[#0F766E]">ใบขอซื้อ (PR)</div>
                <div className="text-xs text-slate-500">PURCHASE REQUEST</div>
              </div>
            </div>

            <div className="text-xs bg-slate-50 rounded-lg p-3">
              <strong>วัตถุประสงค์:</strong> {reason}
            </div>

            <table className="w-full border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-50 text-left">
                  <th className="py-2 px-2">รายการ</th>
                  <th className="py-2 px-2 text-center">จำนวน</th>
                  <th className="py-2 px-2 text-right">ราคา/หน่วย</th>
                  <th className="py-2 px-2 text-right">รวม (บาท)</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr key={it.id} className="border-b border-slate-100">
                    <td className="py-2 px-2">{it.name || "-"}</td>
                    <td className="py-2 px-2 text-center">{it.qty}</td>
                    <td className="py-2 px-2 text-right font-mono">{fmt(it.unitPrice)}</td>
                    <td className="py-2 px-2 text-right font-mono">{fmt(it.qty * it.unitPrice)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="text-xs">
                <tr>
                  <td colSpan={3} className="pt-3 px-2 text-right text-slate-600">ยอดรวมก่อนภาษี</td>
                  <td className="pt-3 px-2 text-right font-mono">{fmt(totals.subtotal)}</td>
                </tr>
                {includeVat && (
                  <tr>
                    <td colSpan={3} className="py-1 px-2 text-right text-slate-600">ภาษีมูลค่าเพิ่ม 7%</td>
                    <td className="py-1 px-2 text-right font-mono">{fmt(totals.vat)}</td>
                  </tr>
                )}
                <tr className="font-bold text-sm">
                  <td colSpan={3} className="py-2 px-2 text-right">ยอดรวมสุทธิ</td>
                  <td className="py-2 px-2 text-right font-mono text-[#0F766E]">{fmt(totals.grandTotal)} ฿</td>
                </tr>
              </tfoot>
            </table>

            <div className="grid grid-cols-2 gap-8 pt-8 text-center text-xs text-slate-600">
              <div className="space-y-8">
                <div className="border-b border-slate-400 mx-6" />
                <div>ผู้ขอซื้อ (วันที่ ____/____/____)</div>
              </div>
              <div className="space-y-8">
                <div className="border-b border-slate-400 mx-6" />
                <div>ผู้อนุมัติจัดซื้อ (วันที่ ____/____/____)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Plus, Printer, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { numberToThaiBahtText } from "@/lib/bahtText";
import { calculateReceiptTotals, type ReceiptItem } from "@/lib/workWave19Calc";

const INITIAL_ITEMS: ReceiptItem[] = [
  { id: "r1", description: "ค่าบริการออกแบบกราฟิกสื่อโฆษณา", qty: 1, unitPrice: 3500 },
  { id: "r2", description: "ปรับแก้ไขไฟล์สำหรับพิมพ์เพิ่มเติม", qty: 2, unitPrice: 500 },
];

export function ReceiptMakerClient() {
  const [docNo, setDocNo] = useState("RC-202701-001");
  const [docDate, setDocDate] = useState("2 มกราคม 2570");
  const [sellerName, setSellerName] = useState("ร้าน/ฟรีแลนซ์ ตัวอย่าง");
  const [sellerContact, setSellerContact] = useState("โทร 081-234-5678 • กรุงเทพมหานคร");
  const [buyerName, setBuyerName] = useState("คุณลูกค้า / บริษัท ตัวอย่าง จำกัด");
  const [paymentMethod, setPaymentMethod] = useState("โอนผ่านธนาคาร / พร้อมเพย์");
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState<ReceiptItem[]>(INITIAL_ITEMS);

  const totals = useMemo(() => calculateReceiptTotals(items, discount), [items, discount]);
  const thaiBahtText = useMemo(() => numberToThaiBahtText(totals.grandTotal), [totals.grandTotal]);

  const addItem = () => {
    setItems((p) => [...p, { id: `${Date.now()}`, description: `รายการที่ ${p.length + 1}`, qty: 1, unitPrice: 0 }]);
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="สร้างใบเสร็จรับเงิน / บิลเงินสด A4"
      description="กรอกรายการสินค้าหรือบริการ รวมยอดสุทธิพร้อมแปลงเป็นตัวอักษรบาทไทยอัตโนมัติ จัดหน้า A4 สั่งพิมพ์หรือบันทึก PDF ได้ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3.5 print:hidden">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เลขที่ใบเสร็จ</label>
              <input
                type="text"
                value={docNo}
                onChange={(e) => setDocNo(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">วันที่ออกบิล</label>
              <input
                type="text"
                value={docDate}
                onChange={(e) => setDocDate(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อผู้รับเงิน / ร้านค้า</label>
            <input
              type="text"
              value={sellerName}
              onChange={(e) => setSellerName(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ข้อมูลติดต่อผู้รับเงิน</label>
            <input
              type="text"
              value={sellerContact}
              onChange={(e) => setSellerContact(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">ได้รับเงินจาก (ชื่อลูกค้า)</label>
            <input
              type="text"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">วิธีชำระเงิน</label>
              <input
                type="text"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ส่วนลดรวม (บาท)</label>
              <input
                type="number"
                min={0}
                value={discount}
                onChange={(e) => setDiscount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs font-bold text-slate-600">รายการ ({items.length})</span>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มรายการ
            </button>
          </div>

          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-12 gap-2 items-end rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5"
              >
                <div className="col-span-12">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      setItems((p) => p.map((x) => (x.id === item.id ? { ...x, description: e.target.value } : x)))
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#1E293B]"
                  />
                </div>
                <div className="col-span-4">
                  <label className="block text-[10px] text-slate-500">จำนวน</label>
                  <input
                    type="number"
                    min={1}
                    value={item.qty}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x) => (x.id === item.id ? { ...x, qty: Math.max(1, Number(e.target.value) || 1) } : x))
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-bold"
                  />
                </div>
                <div className="col-span-6">
                  <label className="block text-[10px] text-slate-500">ราคา/หน่วย (บาท)</label>
                  <input
                    type="number"
                    min={0}
                    value={item.unitPrice}
                    onChange={(e) =>
                      setItems((p) =>
                        p.map((x) =>
                          x.id === item.id ? { ...x, unitPrice: Math.max(0, Number(e.target.value) || 0) } : x
                        )
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-bold"
                  />
                </div>
                <div className="col-span-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setItems((p) => p.filter((x) => x.id !== item.id))}
                    className="rounded-lg p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="ลบรายการ"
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
            พิมพ์ / บันทึกเป็น PDF (A4)
          </button>
        </div>

        <div className="lg:col-span-7 keep-light rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-xs text-[#1E293B] space-y-5">
          <div className="flex items-start justify-between border-b-2 border-[#0F766E] pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0F766E]">ใบเสร็จรับเงิน / บิลเงินสด</h2>
              <p className="text-xs font-semibold text-slate-500">RECEIPT / CASH BILL</p>
            </div>
            <div className="text-right text-xs space-y-0.5">
              <p className="font-bold">เลขที่: {docNo}</p>
              <p>วันที่: {docDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-0.5">
              <p className="font-bold text-slate-500">ผู้รับเงิน / ผู้ออกเอกสาร</p>
              <p className="font-bold text-sm">{sellerName}</p>
              <p className="text-slate-600">{sellerContact}</p>
            </div>
            <div className="space-y-0.5">
              <p className="font-bold text-slate-500">ได้รับเงินจาก</p>
              <p className="font-bold text-sm">{buyerName}</p>
              <p className="text-slate-600">ชำระโดย: {paymentMethod}</p>
            </div>
          </div>

          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-[#F0FDFA] text-[#0F766E] border-y border-[#99F6E4]">
                <th className="py-2 px-2 text-center w-10">#</th>
                <th className="py-2 px-2 text-left">รายการ</th>
                <th className="py-2 px-2 text-right w-16">จำนวน</th>
                <th className="py-2 px-2 text-right w-24">ราคา/หน่วย</th>
                <th className="py-2 px-2 text-right w-28">จำนวนเงิน</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id} className="border-b border-slate-100">
                  <td className="py-2 px-2 text-center">{idx + 1}</td>
                  <td className="py-2 px-2">{item.description}</td>
                  <td className="py-2 px-2 text-right">{item.qty}</td>
                  <td className="py-2 px-2 text-right">
                    {item.unitPrice.toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-2 px-2 text-right font-semibold">
                    {(item.qty * item.unitPrice).toLocaleString("th-TH", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pt-2">
            <div className="rounded-lg bg-[#F8FAFC] border border-slate-200 px-3 py-2 text-xs">
              <span className="text-slate-500">ตัวอักษร: </span>
              <strong className="text-[#0F766E]">({thaiBahtText})</strong>
            </div>
            <div className="w-full sm:w-64 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span>รวมเป็นเงิน</span>
                <span>฿{totals.subtotal.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-rose-600">
                  <span>ส่วนลด</span>
                  <span>-฿{totals.discountAmount.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-slate-300 pt-1.5 text-sm font-extrabold text-[#0F766E]">
                <span>ยอดรับเงินสุทธิ</span>
                <span>฿{totals.grandTotal.toLocaleString("th-TH", { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-10 text-center text-xs">
            <div className="space-y-6">
              <p>ลงชื่อ ...............................................</p>
              <p>ผู้จ่ายเงิน</p>
            </div>
            <div className="space-y-6">
              <p>ลงชื่อ ...............................................</p>
              <p>ผู้รับเงิน ({sellerName})</p>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

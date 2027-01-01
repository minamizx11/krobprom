"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import {
  FileSpreadsheet,
  Plus,
  Trash2,
  Printer,
  QrCode,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { numberToThaiBahtText } from "@/lib/bahtText";
import {
  generatePromptPayPayload,
  parsePromptPayTarget,
} from "@/lib/promptpay";

type DocType = "quotation" | "invoice" | "receipt";

const DOC_TYPES: Record<DocType, { th: string; en: string; prefix: string }> = {
  quotation: { th: "ใบเสนอราคา", en: "QUOTATION", prefix: "QT" },
  invoice: { th: "ใบแจ้งหนี้", en: "INVOICE", prefix: "INV" },
  receipt: { th: "ใบเสร็จรับเงิน", en: "RECEIPT", prefix: "REC" },
};

interface LineItem {
  id: string;
  description: string;
  qty: string;
  unitPrice: string;
}

function getTodayThaiDate(): string {
  const now = new Date();
  const months = [
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม",
  ];
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear() + 543}`;
}

function fmt(val: number): string {
  return val.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function InvoiceMakerClient() {
  const [docType, setDocType] = useState<DocType>("quotation");
  const [docNumber, setDocNumber] = useState<string>("QT-2570-001");
  const [docDate, setDocDate] = useState<string>("");

  const [sellerName, setSellerName] = useState<string>("สตูดิโอ ครบพร้อม (ฟรีแลนซ์)");
  const [sellerInfo, setSellerInfo] = useState<string>(
    "99/9 แขวงปทุมวัน เขตปทุมวัน กรุงเทพฯ 10330 • โทร 081-234-5678"
  );
  const [buyerName, setBuyerName] = useState<string>("บริษัท ลูกค้าตัวอย่าง จำกัด");
  const [buyerInfo, setBuyerInfo] = useState<string>(
    "เลขประจำตัวผู้เสียภาษี 0-1055-60000-00-0 • กรุงเทพมหานคร"
  );

  const [items, setItems] = useState<LineItem[]>([
    {
      id: "l1",
      description: "ออกแบบและพัฒนาหน้าเว็บไซต์ (Landing Page)",
      qty: "1",
      unitPrice: "15000",
    },
    {
      id: "l2",
      description: "ปรับแต่ง SEO และความเร็วหน้าเว็บ",
      qty: "1",
      unitPrice: "5000",
    },
  ]);

  const [enableVat, setEnableVat] = useState<boolean>(false);
  const [enableWht3, setEnableWht3] = useState<boolean>(true);
  const [promptPayId, setPromptPayId] = useState<string>("");
  const [note, setNote] = useState<string>("กรุณาชำระเงินภายใน 15 วันนับจากวันที่ออกเอกสาร");
  const [qrUrl, setQrUrl] = useState<string | null>(null);

  // Auto-fill Thai date on client mount without hydration mismatch
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setDocDate((prev) => (prev === "" ? getTodayThaiDate() : prev));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const calc = useMemo(() => {
    const subtotal = items.reduce((sum, item) => {
      const q = Math.max(0, Number(item.qty) || 0);
      const p = Math.max(0, Number(item.unitPrice) || 0);
      return sum + q * p;
    }, 0);
    const vat = enableVat ? subtotal * 0.07 : 0;
    const grandTotal = subtotal + vat;
    const wht = enableWht3 ? subtotal * 0.03 : 0;
    const netPayable = grandTotal - wht;
    return {
      subtotal,
      vat,
      grandTotal,
      wht,
      netPayable,
      bahtText: numberToThaiBahtText(netPayable),
    };
  }, [items, enableVat, enableWht3]);

  const parsedTarget = useMemo(
    () => parsePromptPayTarget(promptPayId),
    [promptPayId]
  );

  // Generate optional PromptPay QR for netPayable
  useEffect(() => {
    if (!parsedTarget.valid) {
      const raf = window.requestAnimationFrame(() => setQrUrl(null));
      return () => window.cancelAnimationFrame(raf);
    }

    let cancelled = false;
    try {
      const payload = generatePromptPayPayload(
        parsedTarget.digits,
        calc.netPayable > 0 ? calc.netPayable : undefined
      );
      QRCode.toDataURL(payload, {
        width: 220,
        margin: 1,
        errorCorrectionLevel: "M",
      })
        .then((url) => {
          if (!cancelled) setQrUrl(url);
        })
        .catch(() => {
          if (!cancelled) setQrUrl(null);
        });
    } catch {
      const raf = window.requestAnimationFrame(() => setQrUrl(null));
      return () => window.cancelAnimationFrame(raf);
    }

    return () => {
      cancelled = true;
    };
  }, [parsedTarget.valid, parsedTarget.digits, calc.netPayable]);

  const handleSwitchDocType = (next: DocType) => {
    setDocType(next);
    setDocNumber((prev) => prev.replace(/^(QT|INV|REC)/, DOC_TYPES[next].prefix));
  };

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}`,
        description: `รายการที่ ${prev.length + 1}`,
        qty: "1",
        unitPrice: "0",
      },
    ]);
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างใบเสนอราคา / ใบแจ้งหนี้ / ใบเสร็จรับเงิน PDF"
      description="ออกเอกสารการค้าภาษาไทยอย่างมืออาชีพ คำนวณ VAT 7% + หัก ณ ที่จ่าย 3% แปลงคำอ่านบาทถ้วนอัตโนมัติ แนบ QR พร้อมเพย์ท้ายเอกสาร และพิมพ์/บันทึกเป็น PDF ได้ทันที"
      disclaimer="แบบฟอร์มนี้เป็นเครื่องมือช่วยจัดทำเอกสารเบื้องต้นสำหรับฟรีแลนซ์และร้านค้า กรณีออกใบกำกับภาษีเต็มรูปแบบ (Tax Invoice) โปรดตรวจสอบองค์ประกอบตามมาตรา 86/4 ประมวลรัษฎากร"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Form (hidden when printing) */}
        <div className="no-print lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <FileSpreadsheet className="h-4 w-4 text-[#0F766E]" />
              <span>ประเภทและข้อมูลเอกสาร</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(DOC_TYPES) as DocType[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSwitchDocType(key)}
                  className={`rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                    docType === key
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  {DOC_TYPES[key].th}
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  เลขที่เอกสาร
                </label>
                <input
                  type="text"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  วันที่ออกเอกสาร (พ.ศ.)
                </label>
                <input
                  type="text"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>

            <div className="space-y-2.5 border-t border-[#E2E8F0] pt-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ชื่อผู้ออกเอกสาร / ร้านค้า / ฟรีแลนซ์
                </label>
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ที่อยู่ / เบอร์โทร / เลขผู้เสียภาษี (ผู้ขาย)
                </label>
                <input
                  type="text"
                  value={sellerInfo}
                  onChange={(e) => setSellerInfo(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ชื่อลูกค้า / บริษัทผู้รับเอกสาร
                </label>
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ข้อมูลลูกค้าเพิ่มเติม
                </label>
                <input
                  type="text"
                  value={buyerInfo}
                  onChange={(e) => setBuyerInfo(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>
            </div>

            {/* Line Items */}
            <div className="space-y-2.5 border-t border-[#E2E8F0] pt-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E293B]">
                  รายการสินค้า / บริการ ({items.length})
                </span>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-1 text-xs font-bold text-[#0F766E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  เพิ่มรายการ
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 space-y-2"
                >
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) =>
                            x.id === item.id
                              ? { ...x, description: e.target.value }
                              : x
                          )
                        )
                      }
                      className="flex-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setItems((prev) =>
                          prev.length > 1
                            ? prev.filter((x) => x.id !== item.id)
                            : prev
                        )
                      }
                      aria-label="ลบรายการ"
                      className="p-1 text-slate-400 hover:text-[#D97706] cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      value={item.qty}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) =>
                            x.id === item.id ? { ...x, qty: e.target.value } : x
                          )
                        )
                      }
                      placeholder="จำนวน"
                      className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs"
                    />
                    <input
                      type="number"
                      min={0}
                      value={item.unitPrice}
                      onChange={(e) =>
                        setItems((prev) =>
                          prev.map((x) =>
                            x.id === item.id
                              ? { ...x, unitPrice: e.target.value }
                              : x
                          )
                        )
                      }
                      placeholder="ราคาต่อหน่วย"
                      className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-right text-xs font-bold"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Tax & PromptPay */}
            <div className="space-y-3 border-t border-[#E2E8F0] pt-3">
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableVat}
                    onChange={(e) => setEnableVat(e.target.checked)}
                    className="h-4 w-4 accent-[#0F766E]"
                  />
                  <span>บวก VAT 7%</span>
                </label>
                <label className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-xs font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableWht3}
                    onChange={(e) => setEnableWht3(e.target.checked)}
                    className="h-4 w-4 accent-[#0F766E]"
                  />
                  <span>หัก ณ ที่จ่าย 3%</span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 mb-1">
                  <QrCode className="h-3.5 w-3.5 text-[#0F766E]" />
                  เบอร์พร้อมเพย์แนบท้ายบิล (ไม่บังคับ)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={promptPayId}
                  onChange={(e) => setPromptPayId(e.target.value)}
                  placeholder="เช่น 0812345678"
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  หมายเหตุท้ายเอกสาร
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs"
                />
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#115E59] cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                พิมพ์ / บันทึกเป็น PDF (A4)
              </button>
            </div>
          </div>
        </div>

        {/* Right: Printable A4 Sheet */}
        <div className="lg:col-span-7">
          <div className="keep-light print-only-sheet rounded-2xl border border-[#CBD5E1] bg-white p-7 sm:p-10 shadow-sm text-[#0F172A] space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-[#0F766E] pb-5">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">
                  {sellerName}
                </h2>
                <p className="text-xs text-slate-600 mt-1 max-w-md">
                  {sellerInfo}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-[#0F766E]">
                  {DOC_TYPES[docType].th}
                </p>
                <p className="text-[11px] font-bold tracking-widest text-slate-400">
                  {DOC_TYPES[docType].en}
                </p>
                <p className="mt-2 text-xs">
                  <strong>เลขที่:</strong> {docNumber}
                </p>
                <p className="text-xs">
                  <strong>วันที่:</strong> {docDate || "—"}
                </p>
              </div>
            </div>

            {/* Buyer */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
              <p className="font-bold text-slate-500 uppercase text-[10px]">
                ลูกค้า / ผู้รับเอกสาร
              </p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">
                {buyerName}
              </p>
              <p className="text-slate-600 mt-0.5">{buyerInfo}</p>
            </div>

            {/* Items Table */}
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-50 text-slate-600">
                  <th className="py-2.5 px-2 font-bold">#</th>
                  <th className="py-2.5 px-2 font-bold">รายการ</th>
                  <th className="py-2.5 px-2 text-right font-bold">จำนวน</th>
                  <th className="py-2.5 px-2 text-right font-bold">ราคา/หน่วย</th>
                  <th className="py-2.5 px-2 text-right font-bold">รวม (บาท)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {items.map((item, idx) => {
                  const lineTotal =
                    (Math.max(0, Number(item.qty) || 0)) *
                    (Math.max(0, Number(item.unitPrice) || 0));
                  return (
                    <tr key={item.id}>
                      <td className="py-2.5 px-2 text-slate-500">{idx + 1}</td>
                      <td className="py-2.5 px-2 font-medium">
                        {item.description}
                      </td>
                      <td className="py-2.5 px-2 text-right">{item.qty}</td>
                      <td className="py-2.5 px-2 text-right">
                        {fmt(Number(item.unitPrice) || 0)}
                      </td>
                      <td className="py-2.5 px-2 text-right font-semibold">
                        {fmt(lineTotal)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Totals + BahtText */}
            <div className="grid gap-4 sm:grid-cols-12 items-start border-t border-slate-200 pt-4">
              <div className="sm:col-span-6 space-y-2 text-xs">
                <div className="rounded-lg bg-teal-50 border border-teal-200 p-3">
                  <p className="text-[10px] font-bold text-teal-800">
                    จำนวนเงินสุทธิ (ตัวอักษร)
                  </p>
                  <p className="mt-0.5 font-bold text-teal-950">
                    ({calc.bahtText})
                  </p>
                </div>
                {note && (
                  <p className="text-slate-600">
                    <strong>หมายเหตุ:</strong> {note}
                  </p>
                )}
              </div>

              <div className="sm:col-span-6 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">รวมเป็นเงิน</span>
                  <span className="font-semibold">{fmt(calc.subtotal)}</span>
                </div>
                {enableVat && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">ภาษีมูลค่าเพิ่ม 7%</span>
                    <span className="font-semibold">{fmt(calc.vat)}</span>
                  </div>
                )}
                {enableWht3 && (
                  <div className="flex justify-between text-amber-700">
                    <span>หักภาษี ณ ที่จ่าย 3%</span>
                    <span>−{fmt(calc.wht)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-300 pt-2 text-sm font-bold text-[#0F766E]">
                  <span>ยอดชำระสุทธิ</span>
                  <span>{fmt(calc.netPayable)} บาท</span>
                </div>
              </div>
            </div>

            {/* Optional PromptPay QR Footer */}
            {qrUrl && (
              <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-3.5 keep-light">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrUrl}
                  alt="PromptPay QR"
                  className="keep-light h-24 w-24 rounded-lg border border-slate-200 p-1"
                />
                <div className="text-xs space-y-0.5">
                  <p className="font-bold text-[#0F766E]">
                    สแกนชำระเงินผ่าน PromptPay
                  </p>
                  <p className="font-mono text-slate-700">
                    หมายเลขพร้อมเพย์: {parsedTarget.formatted}
                  </p>
                  <p className="font-bold text-slate-900">
                    ยอดโอน: {fmt(calc.netPayable)} บาท
                  </p>
                </div>
              </div>
            )}

            {/* Signature lines */}
            <div className="grid grid-cols-2 gap-8 pt-8 text-center text-xs text-slate-600">
              <div>
                <div className="border-b border-slate-400 h-8" />
                <p className="mt-1.5 font-semibold">ผู้ออกเอกสาร ({sellerName})</p>
              </div>
              <div>
                <div className="border-b border-slate-400 h-8" />
                <p className="mt-1.5 font-semibold">ผู้รับเอกสาร / ผู้อนุมัติ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

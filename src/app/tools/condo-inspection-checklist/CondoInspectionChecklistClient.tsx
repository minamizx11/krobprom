"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, Copy, RotateCcw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type InspectStatus = "pending" | "pass" | "defect";

interface InspectItem {
  id: string;
  zone: string;
  label: string;
  status: InspectStatus;
  note: string;
}

const INITIAL_CHECKLIST: InspectItem[] = [
  { id: "c1", zone: "ไฟฟ้า & แอร์", label: "ทดสอบปลั๊กไฟทุกจุด + เช็กสายดินและเบรกเกอร์กันดูด (RCBO)", status: "pending", note: "" },
  { id: "c2", zone: "ไฟฟ้า & แอร์", label: "เปิดแอร์ทุกตัว 30 นาที เช็กความเย็น เสียงดัง และน้ำหยด", status: "pending", note: "" },
  { id: "c3", zone: "ประปา & ห้องน้ำ", label: "เปิดน้ำขังพื้นห้องน้ำ-ระเบียง เช็กความลาดเอียงและท่อระบาย", status: "pending", note: "" },
  { id: "c4", zone: "ประปา & ห้องน้ำ", label: "กดชักโครก เช็กรอยรั่วใต้อ่างล้างหน้าและสายฉีดชำระ", status: "pending", note: "" },
  { id: "c5", zone: "พื้น ผนัง & ฝ้า", label: "เคาะกระเบื้องพื้น-ผนัง เช็กเสียงโปร่ง รอยร้าว และยาแนว", status: "pending", note: "" },
  { id: "c6", zone: "พื้น ผนัง & ฝ้า", label: "ตรวจพื้นลามิเนต/SPC ไม่ยวบ ไม่เผยอ และบัวพื้นแนบสนิท", status: "pending", note: "" },
  { id: "c7", zone: "ประตู & หน้าต่าง", label: "เปิด-ปิดประตู หน้าต่าง บานเลื่อน ล็อกสนิท ไม่มีรอยขูดขีด", status: "pending", note: "" },
  { id: "c8", zone: "ประตู & หน้าต่าง", label: "เช็กขอบซิลิโคนกระจก-วงกบ ป้องกันน้ำฝนรั่วซึม", status: "pending", note: "" },
  { id: "c9", zone: "งานครัว & เฟอร์นิเจอร์", label: "เปิด-ปิดบานพับตู้ครัว ลิ้นชัก และเช็กเครื่องดูดควัน/เตาไฟฟ้า", status: "pending", note: "" },
  { id: "c10", zone: "เอกสาร & กุญแจ", label: "รับกุญแจ คีย์การ์ด รีโมทแอร์ และคู่มือประกันครบตามสัญญา", status: "pending", note: "" },
];

export function CondoInspectionChecklistClient() {
  const { showToast } = useToast();
  const [unitName, setUnitName] = useState("ห้อง/บ้านเลขที่ ...");
  const [items, setItems] = useState<InspectItem[]>(INITIAL_CHECKLIST);

  const stats = useMemo(() => {
    const pass = items.filter((i) => i.status === "pass").length;
    const defect = items.filter((i) => i.status === "defect").length;
    const pending = items.length - pass - defect;
    return { pass, defect, pending };
  }, [items]);

  const setStatus = (id: string, status: InspectStatus) => {
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
  };

  const handleCopyReport = async () => {
    const defects = items.filter((i) => i.status === "defect");
    const lines = [
      `🏠 รายงานตรวจรับบ้าน/คอนโด — ${unitName}`,
      `• ผ่านแล้ว: ${stats.pass}/${items.length} | พบจุดต้องแก้ (Defect): ${stats.defect} | รอตรวจ: ${stats.pending}`,
      ``,
      ...(defects.length > 0
        ? [
            "🔧 รายการ Defect ที่ต้องแจ้งโครงการแก้ไข:",
            ...defects.map((d, idx) => `${idx + 1}. [${d.zone}] ${d.label}${d.note ? ` — หมายเหตุ: ${d.note}` : ""}`),
          ]
        : ["✅ ยังไม่มีรายการ Defect ที่บันทึกไว้"]),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกรายงาน Defect ส่งให้โครงการแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="เช็กลิสต์ตรวจรับบ้าน/คอนโด & บันทึก Defect"
      description="รายการตรวจรับห้อง/บ้านก่อนโอนกรรมสิทธิ์ ครบทุกหมวด ไฟฟ้า ประปา พื้นผนัง หน้าต่าง พร้อมจดหมายเหตุและคัดลอกสรุปส่งโครงการ"
    >
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-4">
          <div className="sm:col-span-1 rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">ชื่อโครงการ / เลขห้อง</label>
            <input
              type="text"
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1 text-xs font-bold text-[#1E293B]"
            />
          </div>
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-3.5">
            <p className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
              ผ่านแล้ว
            </p>
            <p className="text-xl font-extrabold text-[#0F766E] mt-0.5">{stats.pass}</p>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5">
            <p className="text-[11px] font-semibold text-rose-700">พบ Defect ต้องแก้</p>
            <p className="text-xl font-extrabold text-rose-600 mt-0.5">{stats.defect}</p>
          </div>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
            <p className="text-[11px] font-semibold text-slate-500">รอตรวจ</p>
            <p className="text-xl font-extrabold text-[#1E293B] mt-0.5">{stats.pending}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
            <ClipboardCheck className="h-4 w-4 text-[#0F766E]" />
            รายการตรวจรับ ({items.length} ข้อ)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setItems(INITIAL_CHECKLIST);
                showToast("รีเซ็ตเช็กลิสต์แล้ว", "info");
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              รีเซ็ต
            </button>
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center gap-1 rounded-xl bg-[#0F766E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกรายงาน Defect
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-3.5 space-y-2 ${
                item.status === "pass"
                  ? "border-[#99F6E4] bg-[#F0FDFA]"
                  : item.status === "defect"
                  ? "border-rose-200 bg-rose-50/70"
                  : "border-[#E2E8F0] bg-white"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 mb-1">
                    {item.zone}
                  </span>
                  <p className="text-xs font-semibold text-[#1E293B]">{item.label}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStatus(item.id, "pass")}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      item.status === "pass"
                        ? "bg-[#0F766E] text-white"
                        : "border border-[#CBD5E1] bg-white text-slate-600"
                    }`}
                  >
                    ผ่าน
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus(item.id, "defect")}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                      item.status === "defect"
                        ? "bg-rose-600 text-white"
                        : "border border-[#CBD5E1] bg-white text-slate-600"
                    }`}
                  >
                    แก้ Defect
                  </button>
                </div>
              </div>
              <input
                type="text"
                value={item.note}
                onChange={(e) =>
                  setItems((p) => p.map((x) => (x.id === item.id ? { ...x, note: e.target.value } : x)))
                }
                placeholder="จดตำแหน่งหรือรายละเอียด Defect (เช่น มุมขวาผนังห้องนอน)..."
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </div>
    </ToolShell>
  );
}

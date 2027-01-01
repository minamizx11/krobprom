"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { generateWorkEmailTemplate, type WorkEmailKind } from "@/lib/workWave18Calc";

const KINDS: { id: WorkEmailKind; label: string }[] = [
  { id: "leave", label: "ขออนุญาตลางาน" },
  { id: "followup", label: "ติดตามงานสุภาพ" },
  { id: "deliver", label: "ส่งมอบงาน / ใบเสนอราคา" },
  { id: "reschedule", label: "ขอเลื่อนนัดประชุม" },
];

export function WorkEmailTemplatesClient() {
  const { showToast } = useToast();
  const [kind, setKind] = useState<WorkEmailKind>("leave");
  const [recipient, setRecipient] = useState("คุณสมศักดิ์ (หัวหน้าทีม)");
  const [senderName, setSenderName] = useState("สมชาย ใจดี");
  const [detail, setDetail] = useState("มีธุระส่วนตัวที่ต้องไปติดต่อราชการ");
  const [dateInfo, setDateInfo] = useState("วันศุกร์ที่ 15 มกราคม 2570");

  const mail = useMemo(
    () => generateWorkEmailTemplate({ kind, recipient, senderName, detail, dateInfo }),
    [kind, recipient, senderName, detail, dateInfo]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${mail.subject}\n\n${mail.body}`);
      showToast("คัดลอกอีเมลแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เทมเพลตอีเมลทำงาน (ลางาน / ตามงาน / ส่งงาน / เลื่อนนัด)"
      description="เลือกสถานการณ์ กรอกชื่อและรายละเอียด สร้างอีเมลทำงานภาษาสุภาพมืออาชีพพร้อมคัดลอกส่งได้ทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKind(k.id)}
                className={`rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${kind === k.id ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"}`}
              >
                {k.label}
              </button>
            ))}
          </div>

          {[
            { label: "เรียน (ชื่อผู้รับ)", value: recipient, set: setRecipient },
            { label: "ชื่อผู้ส่ง", value: senderName, set: setSenderName },
            { label: "รายละเอียดงาน / เหตุผล", value: detail, set: setDetail },
            { label: "วัน / เวลาที่เกี่ยวข้อง", value: dateInfo, set: setDateInfo },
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
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase text-[#0F766E]">หัวข้ออีเมล (Subject)</div>
              <div className="text-sm font-bold text-[#1E293B]">{mail.subject}</div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอกอีเมล
            </button>
          </div>
          <pre className="whitespace-pre-wrap rounded-xl border border-[#E2E8F0] bg-white p-5 font-sans text-sm leading-7 text-[#1E293B]">
            {mail.body}
          </pre>
        </div>
      </div>
    </ToolShell>
  );
}

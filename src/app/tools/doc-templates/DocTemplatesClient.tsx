"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Printer, Copy, FileSignature } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

type TemplateId = "power-of-attorney" | "leave-request" | "resignation";

const TEMPLATES: { id: TemplateId; label: string; sub: string }[] = [
  {
    id: "power-of-attorney",
    label: "ใบมอบอำนาจทั่วไป",
    sub: "มอบหมายผู้อื่นดำเนินการแทน",
  },
  {
    id: "leave-request",
    label: "ใบลาป่วย / ลากิจ",
    sub: "แจ้งลาหยุดงานอย่างเป็นทางการ",
  },
  {
    id: "resignation",
    label: "หนังสือขอลาออกจากงาน",
    sub: "แจ้งความประสงค์ลาออกล่วงหน้า",
  },
];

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

export function DocTemplatesClient() {
  const { showToast } = useToast();

  const [templateId, setTemplateId] = useState<TemplateId>("power-of-attorney");
  const [docDate, setDocDate] = useState<string>("");
  const [writtenAt, setWrittenAt] = useState<string>("กรุงเทพมหานคร");

  // Shared sender fields
  const [fullName, setFullName] = useState<string>("นายครบพร้อม ใจดี");
  const [positionOrId, setPositionOrId] = useState<string>("พนักงานประจำ / ฝ่ายปฏิบัติการ");
  const [address, setAddress] = useState<string>(
    "99/9 แขวงปทุมวัน เขตปทุมวัน กรุงเทพมหานคร 10330"
  );

  // Power of attorney fields
  const [attorneyName, setAttorneyName] = useState<string>("นางสาวสมหญิง ใจดี");
  const [attorneyPurpose, setAttorneyPurpose] = useState<string>(
    "ดำเนินการติดต่อรับเอกสารและลงนามรับรองแทนข้าพเจ้า ณ หน่วยงานที่เกี่ยวข้อง"
  );

  // Leave request fields
  const [recipient, setRecipient] = useState<string>("ผู้จัดการฝ่ายบุคคล / หัวหน้างาน");
  const [leaveType, setLeaveType] = useState<string>("ลากิจส่วนตัว");
  const [leaveRange, setLeaveRange] = useState<string>("วันที่ 10 – 11 กุมภาพันธ์ 2570 (รวม 2 วัน)");
  const [leaveReason, setLeaveReason] = useState<string>("ติดภารกิจส่วนตัวและติดต่อราชการ");

  // Resignation fields
  const [companyName, setCompanyName] = useState<string>("บริษัท ตัวอย่าง จำกัด");
  const [effectiveDate, setEffectiveDate] = useState<string>("1 มีนาคม 2570");
  const [resignReason, setResignReason] = useState<string>(
    "มีความประสงค์ออกไปศึกษาต่อและพัฒนาเส้นทางสายอาชีพ"
  );

  // Auto-fill Buddhist Era date on client mount without hydration mismatch
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setDocDate((prev) => (prev === "" ? getTodayThaiDate() : prev));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const plainText = useMemo(() => {
    const dateLine = docDate || "........................................";

    if (templateId === "power-of-attorney") {
      return [
        "หนังสือมอบอำนาจ",
        `เขียนที่ ${writtenAt}`,
        `วันที่ ${dateLine}`,
        "",
        `โดยหนังสือฉบับนี้ ข้าพเจ้า ${fullName} อยู่บ้านเลขที่ ${address}`,
        `ขอมอบอำนาจให้ ${attorneyName} เป็นผู้รับมอบอำนาจและมีอำนาจดำเนินการแทนข้าพเจ้าในเรื่อง:`,
        `${attorneyPurpose}`,
        "",
        "การใดที่ผู้รับมอบอำนาจได้กระทำไปภายในขอบเขตแห่งหนังสือมอบอำนาจฉบับนี้ ให้ถือเสมือนว่าข้าพเจ้าได้กระทำด้วยตนเองทุกประการ เพื่อเป็นหลักฐานจึงได้ลงลายมือชื่อไว้เป็นสำคัญ",
        "",
        `ลงชื่อ ........................................ ผู้มอบอำนาจ (${fullName})`,
        `ลงชื่อ ........................................ ผู้รับมอบอำนาจ (${attorneyName})`,
        "ลงชื่อ ........................................ พยาน",
      ].join("\n");
    }

    if (templateId === "leave-request") {
      return [
        `ใบขอ${leaveType}`,
        `เขียนที่ ${writtenAt}`,
        `วันที่ ${dateLine}`,
        "",
        `เรื่อง ขอ${leaveType}`,
        `เรียน ${recipient}`,
        "",
        `ข้าพเจ้า ${fullName} ตำแหน่ง ${positionOrId}`,
        `มีความประสงค์ขอ${leaveType} เนื่องจาก ${leaveReason}`,
        `ตั้งแต่วันที่ ${leaveRange}`,
        "",
        "จึงเรียนมาเพื่อโปรดพิจารณาอนุญาต",
        "",
        "ขอแสดงความนับถือ",
        `ลงชื่อ ........................................ (${fullName})`,
      ].join("\n");
    }

    return [
      "หนังสือขอลาออกจากงาน",
      `เขียนที่ ${writtenAt}`,
      `วันที่ ${dateLine}`,
      "",
      "เรื่อง ขอลาออกจากงาน",
      `เรียน ${recipient} ${companyName}`,
      "",
      `ข้าพเจ้า ${fullName} ตำแหน่ง ${positionOrId}`,
      `มีความประสงค์ขอลาออกจากการเป็นพนักงานของ ${companyName} เนื่องจาก ${resignReason}`,
      `โดยขอให้มีผลบังคับตั้งแต่วันที่ ${effectiveDate} เป็นต้นไป`,
      "",
      "ทั้งนี้ ข้าพเจ้ายินดีส่งมอบงานและทรัพย์สินของบริษัทให้เรียบร้อยก่อนวันสิ้นสุดการทำงาน และขอขอบพระคุณบริษัทและผู้บังคับบัญชาที่ได้ให้โอกาสและการสนับสนุนตลอดระยะเวลาที่ผ่านมา",
      "",
      "จึงเรียนมาเพื่อโปรดพิจารณา",
      "",
      "ขอแสดงความนับถือ",
      `ลงชื่อ ........................................ (${fullName})`,
    ].join("\n");
  }, [
    templateId,
    writtenAt,
    docDate,
    fullName,
    address,
    attorneyName,
    attorneyPurpose,
    leaveType,
    recipient,
    positionOrId,
    leaveReason,
    leaveRange,
    companyName,
    resignReason,
    effectiveDate,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainText);
      showToast("คัดลอกข้อความเอกสารเรียบร้อยแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกข้อความได้ กรุณาลองอีกครั้ง", "warning");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="สร้างใบมอบอำนาจ / ใบลาสำเร็จรูป"
      description="กรอกรายละเอียดในแบบฟอร์มภาษาไทยมาตรฐาน แล้วกดสั่งพิมพ์หน้ากระดาษ A4 หรือบันทึกเป็น PDF ได้ทันที ไม่เก็บข้อมูลส่วนตัวไว้บนเซิร์ฟเวอร์"
      disclaimer="แบบฟอร์มเหล่านี้เป็นตัวอย่างเอกสารทั่วไปเพื่ออำนวยความสะดวก กรณีติดต่อหน่วยงานราชการเฉพาะทาง (เช่น กรมที่ดิน หรือกรมการขนส่งทางบก) อาจต้องใช้แบบฟอร์มเฉพาะของหน่วยงานนั้นพร้อมติดอากรแสตมป์"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Form (hidden on print) */}
        <div className="no-print lg:col-span-5 space-y-5">
          {/* Template Switcher */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <FileSignature className="h-4 w-4 text-[#0F766E]" />
              <span>1. เลือกเทมเพลตเอกสาร</span>
            </div>
            <div className="space-y-2">
              {TEMPLATES.map((tpl) => {
                const active = templateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setTemplateId(tpl.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#0F766E] bg-[#F0FDFA] ring-1 ring-[#99F6E4]"
                        : "border-[#E2E8F0] bg-white hover:bg-slate-50"
                    }`}
                  >
                    <p
                      className={`text-sm font-bold ${
                        active ? "text-[#0F766E]" : "text-[#1E293B]"
                      }`}
                    >
                      {tpl.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{tpl.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Fields */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3.5">
            <h2 className="text-sm font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-2.5">
              2. กรอกข้อมูลในเอกสาร
            </h2>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  เขียนที่
                </label>
                <input
                  type="text"
                  value={writtenAt}
                  onChange={(e) => setWrittenAt(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  วันที่ (พ.ศ.)
                </label>
                <input
                  type="text"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                ชื่อ-นามสกุลผู้ยื่น / ผู้มอบอำนาจ
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
              />
            </div>

            {templateId === "power-of-attorney" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ที่อยู่ผู้มอบอำนาจ
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ชื่อ-นามสกุลผู้รับมอบอำนาจ
                  </label>
                  <input
                    type="text"
                    value={attorneyName}
                    onChange={(e) => setAttorneyName(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ขอบเขตเรื่องที่มอบอำนาจ
                  </label>
                  <textarea
                    rows={3}
                    value={attorneyPurpose}
                    onChange={(e) => setAttorneyPurpose(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
              </>
            )}

            {templateId === "leave-request" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    เรียน (ผู้รับใบลา)
                  </label>
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      ตำแหน่ง / แผนก
                    </label>
                    <input
                      type="text"
                      value={positionOrId}
                      onChange={(e) => setPositionOrId(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      ประเภทการลา
                    </label>
                    <select
                      value={leaveType}
                      onChange={(e) => setLeaveType(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                    >
                      <option value="ลาป่วย">ลาป่วย</option>
                      <option value="ลากิจส่วนตัว">ลากิจส่วนตัว</option>
                      <option value="ลาพักร้อน">ลาพักร้อน</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    ช่วงวันที่ขอลา
                  </label>
                  <input
                    type="text"
                    value={leaveRange}
                    onChange={(e) => setLeaveRange(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    เหตุผลการลา
                  </label>
                  <textarea
                    rows={2}
                    value={leaveReason}
                    onChange={(e) => setLeaveReason(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
              </>
            )}

            {templateId === "resignation" && (
              <>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      เรียน
                    </label>
                    <input
                      type="text"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      ชื่อบริษัท / องค์กร
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      ตำแหน่ง / แผนก
                    </label>
                    <input
                      type="text"
                      value={positionOrId}
                      onChange={(e) => setPositionOrId(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      วันที่มีผลลาออก
                    </label>
                    <input
                      type="text"
                      value={effectiveDate}
                      onChange={(e) => setEffectiveDate(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    เหตุผลการลาออก
                  </label>
                  <textarea
                    rows={2}
                    value={resignReason}
                    onChange={(e) => setResignReason(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-xs font-medium"
                  />
                </div>
              </>
            )}

            {/* Action buttons */}
            <div className="grid gap-2.5 sm:grid-cols-2 pt-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                พิมพ์ / บันทึกเป็น PDF
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-xs font-bold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
              >
                <Copy className="h-4 w-4" />
                คัดลอกข้อความ
              </button>
            </div>
          </div>
        </div>

        {/* Right: Printable White A4 Preview */}
        <div className="lg:col-span-7">
          <div className="keep-light print-only-sheet rounded-2xl border border-[#CBD5E1] bg-white p-8 sm:p-12 shadow-sm min-h-[760px] text-[#0F172A] leading-8">
            <h2 className="text-center text-xl font-bold mb-6">
              {templateId === "power-of-attorney"
                ? "หนังสือมอบอำนาจ"
                : templateId === "leave-request"
                  ? `ใบขอ${leaveType}`
                  : "หนังสือขอลาออกจากงาน"}
            </h2>

            <div className="text-right text-sm space-y-0.5 mb-6">
              <p>เขียนที่ {writtenAt}</p>
              <p>วันที่ {docDate || "........................................"}</p>
            </div>

            <div className="whitespace-pre-line text-sm sm:text-base leading-8 space-y-4">
              {plainText
                .split("\n")
                .slice(4)
                .join("\n")}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

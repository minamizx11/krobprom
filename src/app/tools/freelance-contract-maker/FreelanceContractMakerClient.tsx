"use client";

import React, { useState } from "react";
import { AlertTriangle, Printer } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

export function FreelanceContractMakerClient() {
  const [dateStr, setDateStr] = useState("2 มกราคม 2570");
  const [clientName, setClientName] = useState("บริษัท ตัวอย่าง จำกัด");
  const [freelancerName, setFreelancerName] = useState("นาย/นางสาว ชื่อฟรีแลนซ์");
  const [projectTitle, setProjectTitle] = useState("ออกแบบและพัฒนาเว็บไซต์หน้า Landing Page");
  const [scopeDetail, setScopeDetail] = useState(
    "ออกแบบหน้าแรก 1 หน้า, รองรับมือถือ (Responsive) และส่งมอบไฟล์ต้นฉบับหลังชำระเงินครบถ้วน"
  );
  const [totalFee, setTotalFee] = useState(25000);
  const [paymentTerms, setPaymentTerms] = useState("แบ่งชำระ 2 งวด: มัดจำ 50% ก่อนเริ่มงาน และส่วนที่เหลือ 50% เมื่อส่งมอบงาน");
  const [maxRevisions, setMaxRevisions] = useState(2);
  const [deliveryDate, setDeliveryDate] = useState("30 มกราคม 2570");

  return (
    <ToolShell
      categoryLabel="เอกสารราชการ & สิทธิ"
      title="ร่างสัญญาจ้างงานฟรีแลนซ์พื้นฐาน A4 (Freelance Contract)"
      description="กรอกรายละเอียดขอบเขตงาน งวดจ่าย โควตาแก้ไข และเงื่อนไขสิทธิ์ในผลงาน เพื่อจัดหน้าข้อตกลง A4 พร้อมสั่งพิมพ์หรือ Save PDF"
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 flex items-start gap-2.5 text-xs text-[#92400E] print:hidden">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#D97706]" />
          <p>
            <strong>ข้อควรทราบ:</strong> เอกสารนี้เป็นแบบร่างข้อตกลงจ้างทำของเบื้องต้นเพื่อช่วยลดความเข้าใจคลาดเคลื่อนระหว่างผู้ว่าจ้างและฟรีแลนซ์ ไม่ใช่คำปรึกษาทางกฎหมาย สำหรับงานมูลค่าสูงควรปรึกษานักกฎหมายเพิ่มเติม
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-3 print:hidden">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">วันที่ทำสัญญา</label>
              <input
                type="text"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อผู้ว่าจ้าง (ลูกค้า)</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อผู้รับจ้าง (ฟรีแลนซ์)</label>
              <input
                type="text"
                value={freelancerName}
                onChange={(e) => setFreelancerName(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่องาน / โปรเจกต์</label>
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ขอบเขตงานที่ส่งมอบ</label>
              <textarea
                rows={3}
                value={scopeDetail}
                onChange={(e) => setScopeDetail(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">ค่าจ้างรวม (บาท)</label>
                <input
                  type="number"
                  min={0}
                  value={totalFee}
                  onChange={(e) => setTotalFee(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">แก้ไขฟรีได้ (ครั้ง)</label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={maxRevisions}
                  onChange={(e) => setMaxRevisions(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">เงื่อนไขการชำระเงิน</label>
              <input
                type="text"
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">กำหนดส่งมอบงาน</label>
              <input
                type="text"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm text-[#1E293B]"
              />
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

          <div className="lg:col-span-7 keep-light rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-xs text-[#1E293B] text-sm leading-relaxed space-y-4">
            <div className="text-center border-b border-slate-200 pb-4">
              <h2 className="text-lg font-extrabold">ข้อตกลงสัญญาจ้างทำของ (ฉบับย่อ)</h2>
              <p className="text-xs text-slate-500 mt-1">ทำขึ้นเมื่อวันที่ {dateStr}</p>
            </div>

            <p>
              สัญญานี้ทำขึ้นระหว่าง <strong>{clientName}</strong> (ซึ่งต่อไปนี้เรียกว่า &ldquo;ผู้ว่าจ้าง&rdquo;) ฝ่ายหนึ่ง กับ{" "}
              <strong>{freelancerName}</strong> (ซึ่งต่อไปนี้เรียกว่า &ldquo;ผู้รับจ้าง&rdquo;) อีกฝ่ายหนึ่ง ทั้งสองฝ่ายตกลงร่วมกันดังนี้:
            </p>

            <ol className="list-decimal pl-5 space-y-2.5">
              <li>
                <strong>ชื่องานและขอบเขตงาน:</strong> ผู้ว่าจ้างตกลงว่าจ้างผู้รับจ้างดำเนินงาน{" "}
                <strong>{projectTitle}</strong> โดยมีรายละเอียดดังนี้: {scopeDetail}
              </li>
              <li>
                <strong>ค่าตอบแทนและการชำระเงิน:</strong> ค่าจ้างรวมทั้งสิ้น{" "}
                <strong>{totalFee.toLocaleString("th-TH")} บาท</strong> โดย {paymentTerms}
              </li>
              <li>
                <strong>กำหนดส่งมอบงาน:</strong> ผู้รับจ้างตกลงส่งมอบงานภายในวันที่{" "}
                <strong>{deliveryDate}</strong> (กรณีผู้ว่าจ้างส่งข้อมูลหรือตรวจงานล่าช้า กำหนดส่งมอบจะเลื่อนออกไปตามจำนวนวันที่ล่าช้า)
              </li>
              <li>
                <strong>การแก้ไขงาน:</strong> ผู้ว่าจ้างสามารถขอปรับแก้ไขงานในขอบเขตเดิมได้ไม่เกิน{" "}
                <strong>{maxRevisions} ครั้ง</strong> หากมีการปรับแก้เพิ่มเติมหรือนอกเหนือขอบเขตงานเดิม ทั้งสองฝ่ายจะตกลงค่าใช้จ่ายและระยะเวลาเพิ่มเติมเป็นลายลักษณ์อักษร
              </li>
              <li>
                <strong>ลิขสิทธิ์และสิทธิ์ในผลงาน:</strong> สิทธิ์การใช้งานผลงานและไฟล์ต้นฉบับตามขอบเขตที่ตกลงจะโอนให้แก่ผู้ว่าจ้างเมื่อผู้รับจ้างได้รับชำระค่าจ้างครบถ้วนทุกงวดแล้วเท่านั้น
              </li>
            </ol>

            <div className="grid grid-cols-2 gap-8 pt-10 text-center text-xs">
              <div className="space-y-8">
                <p>ลงชื่อ .......................................................</p>
                <p>({clientName})<br />ผู้ว่าจ้าง</p>
              </div>
              <div className="space-y-8">
                <p>ลงชื่อ .......................................................</p>
                <p>({freelancerName})<br />ผู้รับจ้าง</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

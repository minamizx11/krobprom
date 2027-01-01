"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { decodeJwtToken } from "@/lib/studentWave15Calc";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdHVkZW50XzIwMjciLCJuYW1lIjoiS3JvYlByb20gRGV2Iiwicm9sZSI6InN0dWRlbnQiLCJpYXQiOjE3OTg3MzYwMDAsImV4cCI6MTg5MzQ1NjAwMH0.demo_signature_only";

export function JwtDecoderClient() {
  const [token, setToken] = useState(SAMPLE_JWT);
  const res = useMemo(() => decodeJwtToken(token), [token]);

  const formatDateTh = (iso?: string) => {
    if (!iso) return "-";
    return new Date(iso).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "medium" });
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ถอดรหัส JWT Token & เช็กวันหมดอายุ (JWT Decoder)"
      description="แยกดู Header, Payload และเวลาหมดอายุ (exp/iat) ของ JSON Web Token ทันที ทำงาน 100% ในเบราว์เซอร์ ไม่ส่ง Token ออกไปที่ใด"
      disclaimer="เครื่องมือนี้ใช้สำหรับถอดรหัสเพื่อตรวจสอบโครงสร้างและวันหมดอายุเท่านั้น ไม่ได้ตรวจสอบลายเซ็นดิจิทัล (Signature Verification) และไม่ควรนำ Secret Key มาวางบนเว็บสาธารณะ"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-2">
          <label className="block text-xs font-bold text-slate-600">
            วาง JWT Token (header.payload.signature)
          </label>
          <textarea
            rows={4}
            value={token}
            onChange={(e) => setToken(e.target.value)}
            spellCheck={false}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs text-[#1E293B]"
          />
        </div>

        {!res.valid ? (
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-sm text-[#B45309]">
            {res.error}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="text-xs text-slate-500">ออกเมื่อ (iat)</div>
                <div className="mt-1 text-sm font-bold text-[#1E293B]">
                  {formatDateTh(res.issuedAt)}
                </div>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <div className="text-xs text-slate-500">หมดอายุ (exp)</div>
                <div className="mt-1 text-sm font-bold text-[#1E293B]">
                  {formatDateTh(res.expiresAt)}
                </div>
              </div>
              <div
                className={`rounded-xl border p-4 ${res.isExpired ? "border-[#FDE68A] bg-[#FFFBEB]" : "border-[#99F6E4] bg-[#F0FDFA]"}`}
              >
                <div className="text-xs text-slate-600">สถานะอายุ Token</div>
                <div
                  className={`mt-1 text-sm font-extrabold ${res.isExpired ? "text-[#B45309]" : "text-[#0F766E]"}`}
                >
                  {res.isExpired === undefined
                    ? "ไม่ระบุวันหมดอายุ (ไม่มี exp)"
                    : res.isExpired
                      ? "หมดอายุแล้ว (Expired)"
                      : "ยังไม่หมดอายุ (Active)"}
                </div>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-2">
                <div className="text-xs font-bold uppercase text-[#0F766E]">Header</div>
                <pre className="overflow-auto rounded-xl bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
                  {JSON.stringify(res.header, null, 2)}
                </pre>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 space-y-2">
                <div className="text-xs font-bold uppercase text-[#D97706]">Payload</div>
                <pre className="overflow-auto rounded-xl bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
                  {JSON.stringify(res.payload, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Info } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";

export function Footer() {
  const { openModal } = usePrivacyModal();

  return (
    <footer className="mt-auto border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand & Non-gov disclaimer */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-[#1E293B]">
                KrobProm <span className="text-[#0F766E]">ครบพร้อม</span>
              </span>
              <span className="rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                Zero Upload
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              ชุดเครื่องมือจัดการเอกสาร ราชการ และสิทธิของคนไทยที่ออกแบบให้ใช้งานง่าย
              รวดเร็ว และเคารพความเป็นส่วนตัวด้วยการประมวลผลฝั่ง Client-side 100%
            </p>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:text-[#115E59] underline underline-offset-4 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              อ่านหลักการทำงานแบบ Client-side 100%
            </button>
          </div>

          {/* Tool Links */}
          <div className="md:col-span-7">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              เครื่องมือทั้งหมด ({TOOLS.length} รายการ)
            </h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={tool.href}
                    className="text-sm text-slate-600 hover:text-[#0F766E] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mandatory Official Non-Affiliation Disclaimer */}
        <div className="mt-8 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-4 flex items-start gap-3">
          <Info className="h-5 w-5 shrink-0 text-[#D97706] mt-0.5" />
          <div className="text-xs leading-relaxed text-amber-950">
            <p className="font-semibold">
              KrobProm เป็นเครื่องมืออิสระพัฒนาเพื่ออำนวยความสะดวกประชาชน ไม่ใช่เว็บไซต์ของหน่วยงานราชการ
            </p>
            <p className="mt-1 text-amber-900/80">
              ข้อมูล กฎเกณฑ์ อัตราค่าบริการ และสิทธิประโยชน์เป็นข้อมูลเบื้องต้นเพื่อช่วยวางแผน
              โปรดตรวจสอบประกาศล่าสุดกับหน่วยงานทางการที่เกี่ยวข้องก่อนดำเนินการจริงเสมอ
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#E2E8F0] pt-5 text-xs text-slate-500">
          <p>© 2027 KrobProm (ครบพร้อม) — Modern Civic Utility</p>
          <p>ประมวลผลในเบราว์เซอร์ 100% • ไม่เก็บไฟล์ผู้ใช้</p>
        </div>
      </div>
    </footer>
  );
}

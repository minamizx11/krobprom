"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Info } from "lucide-react";
import { TOOL_CATEGORIES, TOOL_COUNT } from "@/data/toolMeta";
import { usePrivacyModal } from "@/components/PrivacyModal";

const POPULAR_TOOLS = [
  { name: "ขีดคร่อมสำเนาบัตรประชาชน", href: "/tools/watermark" },
  { name: "จัดรูปติดบัตร 1–2 นิ้ว (4×6)", href: "/tools/id-photo" },
  { name: "รวม / แยก / เซ็นชื่อลง PDF", href: "/tools/pdf-merge-split" },
  { name: "คำนวณภาษีเงินได้บุคคลธรรมดา", href: "/tools/thai-tax" },
  { name: "คำนวณค่าไฟบ้าน & TOU", href: "/tools/electric-tou" },
  { name: "กู้บ้านได้เท่าไร & ผ่อน/เดือน", href: "/tools/home-loan-affordability" },
  { name: "คำนวณ GPA & คะแนน TCAS", href: "/tools/gpa-calc" },
  { name: "หารค่าทริป & สร้าง QR พร้อมเพย์", href: "/tools/group-trip-splitter" },
];

const TRUST_LINKS = [
  { name: "เกี่ยวกับเรา (About Us)", href: "/about" },
  { name: "นโยบายความเป็นส่วนตัว (Privacy Policy)", href: "/privacy" },
  { name: "ข้อกำหนดการใช้งาน (Terms of Use)", href: "/terms" },
  { name: "ติดต่อเรา / แจ้งปัญหา (Contact)", href: "/contact" },
];

export function Footer() {
  const { openModal } = usePrivacyModal();

  return (
    <footer className="mt-auto border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand & Client-side summary */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <Link href="/" prefetch={false} className="text-lg font-bold text-[#1E293B]">
                KrobProm <span className="text-[#0F766E]">ครบพร้อม</span>
              </Link>
              <span className="rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                Zero Upload
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              รวม {TOOL_COUNT} เครื่องมือจัดการเอกสาร ราชการ การเงิน การเรียน และชีวิตประจำวันของคนไทย
              ประมวลผลฝั่ง Client-side 100% ฟรีและปลอดภัย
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

          {/* Categories & Hubs */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              หมวดหมู่ &amp; ศูนย์รวม
            </h3>
            <ul className="mt-3 space-y-2">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.id}`}
                    prefetch={false}
                    className="text-sm text-slate-600 hover:text-[#0F766E] transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/tools"
                  prefetch={false}
                  className="text-xs font-bold text-[#0F766E] hover:text-[#115E59] underline underline-offset-4"
                >
                  ศูนย์รวมทั้งหมด ({TOOL_COUNT}) →
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  prefetch={false}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F766E] transition-colors"
                >
                  ชุดเครื่องมือตามสถานการณ์
                </Link>
              </li>
              <li>
                <Link
                  href="/saved"
                  prefetch={false}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F766E] transition-colors"
                >
                  ที่บันทึกไว้ &amp; ใช้ล่าสุด
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools (Compact & SEO-friendly) */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              เครื่องมือยอดนิยม
            </h3>
            <ul className="mt-3 space-y-2">
              {POPULAR_TOOLS.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    prefetch={false}
                    className="text-sm text-slate-600 hover:text-[#0F766E] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Legal Pages */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              ข้อมูลเว็บไซต์ &amp; นโยบาย
            </h3>
            <ul className="mt-3 space-y-2">
              {TRUST_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="text-sm text-slate-600 hover:text-[#0F766E] transition-colors"
                  >
                    {item.name}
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
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[#0F766E]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#0F766E]">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-[#0F766E]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

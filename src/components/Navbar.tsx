"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Menu, X, Compass } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";

export function Navbar() {
  const pathname = usePathname();
  const { openModal } = usePrivacyModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-xs group-hover:bg-[#115E59] transition-colors">
            <Compass className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-[#1E293B]">
              KrobProm <span className="text-[#0F766E] font-semibold">ครบพร้อม</span>
            </span>
            <span className="block text-[11px] text-slate-500">
              เครื่องมือเอกสาร &amp; สิทธิคนไทย
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="เมนูหลัก">
          <Link
            href="/"
            className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#F0FDFA] text-[#0F766E]"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
            }`}
          >
            หน้าหลัก
          </Link>
          {TOOLS.slice(0, 4).map((tool) => {
            const active = pathname === tool.href;
            return (
              <Link
                key={tool.id}
                href={tool.href}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#F0FDFA] text-[#0F766E]"
                    : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
                }`}
              >
                {tool.shortName}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            title="คลิกเพื่อดูรายละเอียดความปลอดภัยแบบ Client-side 100%"
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Client-side 100%</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#E2E8F0] p-2 text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-3 shadow-lg">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block rounded-xl px-3 py-2.5 text-sm font-semibold ${
                pathname === "/"
                  ? "bg-[#F0FDFA] text-[#0F766E]"
                  : "text-[#1E293B] hover:bg-slate-50"
              }`}
            >
              หน้าหลัก — รวมเครื่องมือทั้งหมด (7)
            </Link>
            <div className="my-2 border-t border-[#E2E8F0]" />
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              เครื่องมือทั้งหมด
            </p>
            {TOOLS.map((tool) => {
              const active = pathname === tool.href;
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#F0FDFA] text-[#0F766E]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-[#1E293B]"
                  }`}
                >
                  {tool.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

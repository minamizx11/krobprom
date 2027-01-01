"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Menu, X, Compass, ChevronDown } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const { openModal } = usePrivacyModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isAnyToolActive = TOOLS.some((t) => pathname === t.href);

  // Close desktop dropdown on Escape or click outside
  useEffect(() => {
    if (!dropdownOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          onClick={() => {
            setMobileOpen(false);
            setDropdownOpen(false);
          }}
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
            onClick={() => setDropdownOpen(false)}
            className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#F0FDFA] text-[#0F766E]"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
            }`}
          >
            หน้าหลัก
          </Link>

          {/* All 7 Tools Grouped Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                isAnyToolActive || dropdownOpen
                  ? "bg-[#F0FDFA] text-[#0F766E]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
              }`}
            >
              <span>เครื่องมือทั้งหมด ({TOOLS.length})</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-[36rem] rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl"
              >
                <div className="grid gap-4">
                  {TOOL_CATEGORIES.map((category) => {
                    const categoryTools = TOOLS.filter(
                      (t) => t.category === category.id
                    );
                    return (
                      <div key={category.id}>
                        <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {category.label}
                        </p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {categoryTools.map((tool) => {
                            const active = pathname === tool.href;
                            return (
                              <Link
                                key={tool.id}
                                href={tool.href}
                                role="menuitem"
                                onClick={() => setDropdownOpen(false)}
                                className={`rounded-xl px-3 py-2 transition-colors ${
                                  active
                                    ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                                    : "border border-transparent hover:bg-[#F8FAFC] text-[#1E293B]"
                                }`}
                              >
                                <span className="block text-xs font-bold">
                                  {tool.shortName}
                                </span>
                                <span className="block text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {tool.tagline}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Quick-access popular tools */}
          {TOOLS.slice(0, 3).map((tool) => {
            const active = pathname === tool.href;
            return (
              <Link
                key={tool.id}
                href={tool.href}
                onClick={() => setDropdownOpen(false)}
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
            <span className="hidden sm:inline">Client-side 100%</span>
            <span className="sm:hidden">100%</span>
          </button>

          <ThemeToggle />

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
              หน้าหลัก — รวมเครื่องมือทั้งหมด ({TOOLS.length})
            </Link>
            <div className="my-2 border-t border-[#E2E8F0]" />
            {TOOL_CATEGORIES.map((category) => (
              <div key={category.id} className="pb-1">
                <p className="px-3 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {category.label}
                </p>
                {TOOLS.filter((t) => t.category === category.id).map((tool) => {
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
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

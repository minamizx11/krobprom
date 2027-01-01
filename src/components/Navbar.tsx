"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Menu, X, Compass, ChevronDown, Search } from "lucide-react";
import { TOOLS, TOOL_CATEGORIES } from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { useCommandPalette } from "@/components/CommandPalette";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ToolIcon } from "@/components/ToolIcon";

export function Navbar() {
  const pathname = usePathname();
  const { openModal } = usePrivacyModal();
  const { openPalette } = useCommandPalette();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const isAnyToolActive = TOOLS.some((t) => pathname === t.href);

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
    <header className="no-print sticky top-0 z-40 border-b border-white/60 dark:border-slate-800/80 bg-white/75 dark:bg-[#0B1120]/75 backdrop-blur-xl backdrop-saturate-[1.8] shadow-[0_4px_24px_-12px_rgba(15,23,42,0.12)]">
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
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#115E59] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(15,118,110,0.3)] group-hover:scale-105 transition-transform">
            <Compass className="h-5 w-5" strokeWidth={1.75} />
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

          {/* All Tools Grouped Scrollable Dropdown */}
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
                className="absolute left-0 mt-2 w-[38rem] max-h-[75vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl"
              >
                <div className="grid gap-4">
                  {TOOL_CATEGORIES.map((category) => {
                    const categoryTools = TOOLS.filter(
                      (t) => t.category === category.id
                    );
                    if (categoryTools.length === 0) return null;
                    return (
                      <div key={category.id}>
                        <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {category.label} ({categoryTools.length})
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
                                className={`flex items-start gap-2.5 rounded-xl px-3 py-2 transition-colors ${
                                  active
                                    ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                                    : "border border-transparent hover:bg-[#F8FAFC] text-[#1E293B]"
                                }`}
                              >
                                <ToolIcon
                                  name={tool.iconName}
                                  className="h-4 w-4 shrink-0 mt-0.5 text-[#0F766E]"
                                />
                                <div className="min-w-0">
                                  <span className="block truncate text-xs font-bold">
                                    {tool.shortName}
                                  </span>
                                  <span className="block text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                    {tool.tagline}
                                  </span>
                                </div>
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

          {/* Command Palette Search Button (Desktop) */}
          <button
            type="button"
            onClick={() => {
              setDropdownOpen(false);
              openPalette();
            }}
            className="ml-1 inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-500 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors cursor-pointer"
            aria-label="ค้นหาเครื่องมือด่วน (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" />
            <span>ค้นหาเครื่องมือ...</span>
            <kbd className="rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-400">
              Ctrl K
            </kbd>
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Mobile Search Trigger */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openPalette();
            }}
            aria-label="ค้นหาเครื่องมือด่วน"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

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
        <div className="lg:hidden max-h-[80vh] overflow-y-auto border-t border-[#E2E8F0] bg-white px-4 py-3 shadow-lg">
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
            {TOOL_CATEGORIES.map((category) => {
              const catTools = TOOLS.filter((t) => t.category === category.id);
              if (catTools.length === 0) return null;
              return (
                <div key={category.id} className="pb-1">
                  <p className="px-3 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {category.label} ({catTools.length})
                  </p>
                  {catTools.map((tool) => {
                    const active = pathname === tool.href;
                    return (
                      <Link
                        key={tool.id}
                        href={tool.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                          active
                            ? "bg-[#F0FDFA] text-[#0F766E]"
                            : "text-slate-600 hover:bg-slate-50 hover:text-[#1E293B]"
                        }`}
                      >
                        <ToolIcon
                          name={tool.iconName}
                          className="h-4 w-4 shrink-0 text-[#0F766E]"
                        />
                        <span>{tool.name}</span>
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

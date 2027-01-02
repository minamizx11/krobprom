"use client";

import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  Menu,
  X,
  Compass,
  ChevronDown,
  Search,
  Home,
  Bookmark,
  Layers,
  ArrowRight,
} from "lucide-react";
import {
  TOOL_CATEGORIES,
  TOOL_COUNT,
  loadIndexedTools,
  type IndexedToolItem,
  type ToolCategory,
} from "@/data/toolMeta";
import type { ToolItem } from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { useCommandPalette } from "@/components/CommandPalette";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ToolIcon } from "@/components/ToolIcon";
import { useToolPreferences } from "@/lib/toolPreferences";

export function Navbar() {
  const pathname = usePathname();
  const { openModal } = usePrivacyModal();
  const { openPalette } = useCommandPalette();
  const { favorites } = useToolPreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState("");
  const [expandedCat, setExpandedCat] = useState<ToolCategory | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [indexedTools, setIndexedTools] = useState<IndexedToolItem[] | null>(
    null
  );
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const deferredMobileSearch = useDeferredValue(mobileSearch);

  const isAnyToolActive =
    pathname.startsWith("/tools") || pathname.startsWith("/categories");

  useEffect(() => {
    if (!dropdownOpen && !mobileOpen) return;
    if (indexedTools) return;
    let active = true;
    loadIndexedTools().then((items) => {
      if (active) setIndexedTools(items);
    });
    return () => {
      active = false;
    };
  }, [dropdownOpen, mobileOpen, indexedTools]);

  const toolsByCategory = useMemo(() => {
    const map = new Map<ToolCategory, ToolItem[]>();
    if (!indexedTools) return map;
    for (const cat of TOOL_CATEGORIES) {
      map.set(cat.id, []);
    }
    for (const entry of indexedTools) {
      map.get(entry.tool.category)?.push(entry.tool);
    }
    return map;
  }, [indexedTools]);

  const mobileSearchResults = useMemo(() => {
    const q = deferredMobileSearch.trim().toLowerCase();
    if (!q || !indexedTools) return [];
    const matches: ToolItem[] = [];
    for (const entry of indexedTools) {
      if (entry.searchText.includes(q)) {
        matches.push(entry.tool);
        if (matches.length >= 20) break;
      }
    }
    return matches;
  }, [deferredMobileSearch, indexedTools]);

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

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSearch("");
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/60 dark:border-slate-800/80 bg-white/80 dark:bg-[#0B1120]/80 backdrop-blur-xl backdrop-saturate-[1.8] shadow-[0_4px_24px_-12px_rgba(15,23,42,0.12)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-2.5 group"
          onClick={() => {
            closeMobile();
            setDropdownOpen(false);
          }}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#115E59] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(15,118,110,0.3)] group-hover:scale-105 transition-transform">
            <Compass className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm sm:text-base font-bold tracking-tight text-[#1E293B]">
              KrobProm <span className="text-[#0F766E] font-semibold">ครบพร้อม</span>
            </span>
            <span className="hidden xs:block sm:block truncate text-[11px] text-slate-500">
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
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer tabular-nums ${
                isAnyToolActive || dropdownOpen
                  ? "bg-[#F0FDFA] text-[#0F766E]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
              }`}
            >
              <span>เครื่องมือทั้งหมด ({TOOL_COUNT})</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-[38rem] max-h-[75vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xl"
              >
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <Link
                    href="/tools"
                    prefetch={false}
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors"
                  >
                    <span>ศูนย์รวมเครื่องมือทั้งหมด ({TOOL_COUNT})</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                  <Link
                    href="/collections"
                    prefetch={false}
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
                  >
                    <Layers className="h-3.5 w-3.5" strokeWidth={1.75} />
                    ชุดเครื่องมือตามสถานการณ์
                  </Link>
                </div>
                <div className="grid gap-4">
                  {!indexedTools ? (
                    <p className="py-6 text-center text-xs text-slate-500">
                      กำลังโหลดรายการเครื่องมือ...
                    </p>
                  ) : (
                    TOOL_CATEGORIES.map((category) => {
                      const categoryTools = toolsByCategory.get(category.id) ?? [];
                      if (categoryTools.length === 0) return null;
                      return (
                        <div key={category.id}>
                          <div className="flex items-center justify-between px-2 pb-1.5">
                            <Link
                              href={`/categories/${category.id}`}
                              prefetch={false}
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                              className="text-[11px] font-bold uppercase tracking-wider text-slate-700 hover:text-[#0F766E] transition-colors tabular-nums"
                            >
                              {category.label} ({categoryTools.length})
                            </Link>
                            <Link
                              href={`/categories/${category.id}`}
                              prefetch={false}
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                              className="text-[11px] font-semibold text-[#0F766E] hover:underline"
                            >
                              ดูหมวดนี้ →
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {categoryTools.slice(0, 10).map((tool) => {
                              const active = pathname === tool.href;
                              return (
                                <Link
                                  key={tool.id}
                                  href={tool.href}
                                  prefetch={false}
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
                          {categoryTools.length > 10 && (
                            <Link
                              href={`/categories/${category.id}`}
                              prefetch={false}
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                              className="mt-1.5 block w-full rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-center text-[11px] font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors tabular-nums"
                            >
                              + ดูทั้งหมดในหมวดนี้ ({categoryTools.length} รายการ) →
                            </Link>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/collections"
            prefetch={false}
            onClick={() => setDropdownOpen(false)}
            className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith("/collections")
                ? "bg-[#F0FDFA] text-[#0F766E]"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
            }`}
          >
            ชุดเครื่องมือ
          </Link>

          <Link
            href="/saved"
            prefetch={false}
            onClick={() => setDropdownOpen(false)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === "/saved"
                ? "bg-[#F0FDFA] text-[#0F766E]"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#1E293B]"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>ที่บันทึกไว้</span>
            {favorites.length > 0 && (
              <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#0F766E] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* Command Palette Search Button (Desktop) */}
          <button
            type="button"
            onClick={() => {
              setDropdownOpen(false);
              openPalette();
            }}
            className="ml-1 inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors cursor-pointer"
            title="ค้นหาเครื่องมือด่วน (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>ค้นหาเครื่องมือ...</span>
            <kbd className="rounded-md border border-[#CBD5E1] bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-600">
              Ctrl K
            </kbd>
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Mobile Saved Trigger */}
          <Link
            href="/saved"
            prefetch={false}
            onClick={closeMobile}
            aria-label={
              favorites.length > 0
                ? `ที่บันทึกไว้ (${favorites.length} รายการ)`
                : "ที่บันทึกไว้"
            }
            className="relative inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/90 text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors"
          >
            <Bookmark className="h-4 w-4" strokeWidth={1.75} />
            {favorites.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#0F766E] px-1 text-[10px] font-bold text-white tabular-nums">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* Mobile Search Trigger */}
          <button
            type="button"
            onClick={() => {
              closeMobile();
              openPalette();
            }}
            aria-label="ค้นหาเครื่องมือด่วน"
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/90 text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={openModal}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            title="คลิกเพื่อดูรายละเอียดความปลอดภัยแบบ Client-side 100%"
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span>Client-side 100%</span>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/90 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Liquid Glass Collapsible Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[82dvh] overflow-y-auto border-t border-[#E2E8F0] bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-2xl px-4 py-4 shadow-2xl">
          <div className="space-y-3">
            {/* Search inside Mobile Menu */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F766E]"
                strokeWidth={1.75}
              />
              <input
                id="mobile-nav-search"
                name="mobileSearch"
                type="search"
                value={mobileSearch}
                onChange={(e) => setMobileSearch(e.target.value)}
                placeholder={`ค้นหาจาก ${TOOL_COUNT} เครื่องมือ...`}
                aria-label="ค้นหาเครื่องมือในเมนู"
                className="w-full min-h-[44px] rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] pl-10 pr-9 text-sm text-[#1E293B] focus:border-[#0F766E] focus:outline-none"
              />
              {mobileSearch && (
                <button
                  type="button"
                  onClick={() => setMobileSearch("")}
                  aria-label="ล้างคำค้นหา"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {/* Home, Hub, Collections & Saved Quick Links */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                prefetch={false}
                onClick={closeMobile}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                  pathname === "/"
                    ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                    : "bg-[#F8FAFC] text-[#1E293B] hover:bg-slate-100"
                }`}
              >
                <Home className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
                <span>หน้าหลัก</span>
              </Link>
              <Link
                href="/tools"
                prefetch={false}
                onClick={closeMobile}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold tabular-nums ${
                  pathname === "/tools"
                    ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                    : "bg-[#F8FAFC] text-[#1E293B] hover:bg-slate-100"
                }`}
              >
                <Compass className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
                <span>ทั้งหมด ({TOOL_COUNT})</span>
              </Link>
              <Link
                href="/collections"
                prefetch={false}
                onClick={closeMobile}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                  pathname.startsWith("/collections")
                    ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                    : "bg-[#F8FAFC] text-[#1E293B] hover:bg-slate-100"
                }`}
              >
                <Layers className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
                <span>ชุดเครื่องมือ</span>
              </Link>
              <Link
                href="/saved"
                prefetch={false}
                onClick={closeMobile}
                className={`flex min-h-[44px] items-center justify-between gap-1.5 rounded-xl px-3 py-2 text-xs font-bold ${
                  pathname === "/saved"
                    ? "bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]"
                    : "bg-[#F8FAFC] text-[#1E293B] hover:bg-slate-100"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
                  <span>ที่บันทึกไว้</span>
                </span>
                {favorites.length > 0 && (
                  <span className="rounded-full bg-[#0F766E] px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </div>

            {/* Search Results OR Collapsible Categories */}
            {mobileSearch.trim() ? (
              <div className="space-y-1">
                <p className="px-1 text-[11px] font-bold text-slate-400 tabular-nums">
                  ผลการค้นหา ({mobileSearchResults.length})
                </p>
                {mobileSearchResults.length === 0 ? (
                  <p className="rounded-xl bg-[#F8FAFC] px-3.5 py-4 text-center text-xs text-slate-500">
                    ไม่พบเครื่องมือที่ตรงกับ &ldquo;{mobileSearch}&rdquo;
                  </p>
                ) : (
                  mobileSearchResults.map((tool) => (
                    <Link
                      key={tool.id}
                      href={tool.href}
                      prefetch={false}
                      onClick={closeMobile}
                      className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#1E293B] hover:bg-[#F0FDFA] hover:text-[#0F766E]"
                    >
                      <ToolIcon
                        name={tool.iconName}
                        className="h-4 w-4 shrink-0 text-[#0F766E]"
                      />
                      <span className="truncate">{tool.name}</span>
                    </Link>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-1.5">
                {TOOL_CATEGORIES.map((category) => {
                  const catTools = toolsByCategory.get(category.id) ?? [];
                  const isOpen = expandedCat === category.id;
                  return (
                    <div
                      key={category.id}
                      className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/70 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCat((prev) =>
                            prev === category.id ? null : category.id
                          )
                        }
                        aria-expanded={isOpen}
                        className="flex min-h-[44px] w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-bold text-[#1E293B] cursor-pointer"
                      >
                        <span className="tabular-nums">
                          {category.label}{" "}
                          <span className="text-xs font-semibold text-[#0F766E]">
                            ({catTools.length})
                          </span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#0F766E]" : ""
                          }`}
                          strokeWidth={1.75}
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#E2E8F0] bg-white px-2 py-1.5 space-y-0.5 max-h-64 overflow-y-auto">
                          {catTools.slice(0, 12).map((tool) => {
                            const active = pathname === tool.href;
                            return (
                              <Link
                                key={tool.id}
                                href={tool.href}
                                prefetch={false}
                                onClick={closeMobile}
                                className={`flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                                  active
                                    ? "bg-[#F0FDFA] text-[#0F766E]"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-[#1E293B]"
                                }`}
                              >
                                <ToolIcon
                                  name={tool.iconName}
                                  className="h-4 w-4 shrink-0 text-[#0F766E]"
                                />
                                <span className="truncate">{tool.name}</span>
                              </Link>
                            );
                          })}
                          <Link
                            href={`/categories/${category.id}`}
                            prefetch={false}
                            onClick={closeMobile}
                            className="mt-1 flex min-h-[40px] items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors tabular-nums"
                          >
                            ดูทั้งหมดในหมวดนี้ ({catTools.length} รายการ) →
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Mobile Trust & Info Links */}
            <div className="border-t border-[#E2E8F0] pt-3 space-y-2">
              <button
                type="button"
                onClick={() => {
                  closeMobile();
                  openModal();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                ประมวลผลฝั่ง Client-side 100% (Zero Upload)
              </button>
              <div className="grid grid-cols-2 gap-1.5 text-center text-xs font-medium text-slate-500">
                <Link
                  href="/about"
                  onClick={closeMobile}
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#F8FAFC] py-2 hover:text-[#0F766E]"
                >
                  เกี่ยวกับเรา
                </Link>
                <Link
                  href="/privacy"
                  onClick={closeMobile}
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#F8FAFC] py-2 hover:text-[#0F766E]"
                >
                  นโยบายความเป็นส่วนตัว
                </Link>
                <Link
                  href="/terms"
                  onClick={closeMobile}
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#F8FAFC] py-2 hover:text-[#0F766E]"
                >
                  ข้อกำหนดการใช้งาน
                </Link>
                <Link
                  href="/contact"
                  onClick={closeMobile}
                  className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#F8FAFC] py-2 hover:text-[#0F766E]"
                >
                  ติดต่อเรา
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

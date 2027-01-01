"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Search,
  ShieldCheck,
  ArrowRight,
  Lock,
  Sparkles,
  X,
  Star,
  Clock,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { HOME_FAQS } from "@/lib/toolSeo";
import {
  TOOLS,
  TOOL_CATEGORIES,
  getCategoryLabel,
  type ToolCategory,
  type ToolItem,
} from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { ToolIcon } from "@/components/ToolIcon";
import { useToolPreferences } from "@/lib/toolPreferences";
import { useToast } from "@/components/Toast";

function subscribePopState(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getUrlSearchQuery(): string {
  if (typeof window === "undefined") return "";
  try {
    return new URLSearchParams(window.location.search).get("q") ?? "";
  } catch {
    return "";
  }
}

export function HomeClient() {
  const { openModal } = usePrivacyModal();
  const { showToast } = useToast();
  const { favorites, recent, toggleFavorite, trackRecent, clearRecent } =
    useToolPreferences();

  const urlQuery = useSyncExternalStore(
    subscribePopState,
    getUrlSearchQuery,
    () => ""
  );
  const [userQuery, setUserQuery] = useState<string | null>(null);
  const query = userQuery ?? urlQuery;
  const setQuery = (next: string) => setUserQuery(next);

  const [selectedCategory, setSelectedCategory] = useState<"all" | ToolCategory>(
    "all"
  );

  const favoriteTools = useMemo(
    () =>
      favorites
        .map((slug) => TOOLS.find((t) => t.slug === slug))
        .filter((t): t is ToolItem => Boolean(t)),
    [favorites]
  );

  const recentTools = useMemo(
    () =>
      recent
        .map((slug) => TOOLS.find((t) => t.slug === slug))
        .filter((t): t is ToolItem => Boolean(t)),
    [recent]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchCategory =
        selectedCategory === "all" || tool.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleTogglePin = (e: React.MouseEvent, tool: ToolItem) => {
    e.preventDefault();
    e.stopPropagation();
    const pinned = toggleFavorite(tool.slug);
    showToast(
      pinned
        ? `ปักหมุด "${tool.shortName}" ไว้ในรายการโปรดแล้ว`
        : `นำ "${tool.shortName}" ออกจากรายการโปรดแล้ว`,
      "info"
    );
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-gradient-to-b from-[#F0FDFA] via-white to-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-3xl">
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F766E] shadow-xs hover:bg-[#F0FDFA] transition-colors cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>ประมวลผลฝั่ง Client-side 100% • ไม่มีการอัปโหลดไฟล์</span>
            </button>

            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-[#1E293B] leading-tight">
              เรื่องเอกสาร ราชการ และสิทธิคนไทย{" "}
              <span className="text-[#0F766E]">จัดการให้ครบพร้อมในที่เดียว</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
              รวม {TOOLS.length} เครื่องมือชีวิตประจำวันที่ใช้งานได้จริงทันทีในเบราว์เซอร์
              ตั้งแต่ขีดคร่อมสำเนาบัตร จัดรูปติดบัตร จัดการ PDF/รูปภาพ ภาษี เงินเดือน
              ผ่อนบ้าน/รถ ไปจนถึงสแกนข้อความมิจฉาชีพ — ฟรี ปลอดภัย ไม่อัปโหลดข้อมูลส่วนตัว
            </p>
          </div>

          {/* Search & Category Filters */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-2xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาเครื่องมือ เช่น ขีดคร่อมบัตร, ครอบรูป, PDF, ภาษี, ค่าไฟ TOU, ดูดสี..."
                aria-label="ค้นหาเครื่องมือ"
                className="w-full rounded-2xl border border-[#CBD5E1] bg-white py-3.5 pl-12 pr-11 text-sm sm:text-base text-[#1E293B] placeholder:text-slate-400 shadow-xs focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="ล้างคำค้นหา"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="หมวดหมู่เครื่องมือ"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#0F766E] text-white shadow-xs"
                    : "border border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E]"
                }`}
              >
                ทั้งหมด ({TOOLS.length})
              </button>
              {TOOL_CATEGORIES.map((cat) => {
                const count = TOOLS.filter((t) => t.category === cat.id).length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#0F766E] text-white shadow-xs"
                        : "border border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E]"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Favorites & Recently Used Quick Bars (auto-hidden when empty) */}
      {(favoriteTools.length > 0 || recentTools.length > 0) && !query && (
        <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 space-y-5">
          {favoriteTools.length > 0 && (
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/60 p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B45309]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
                <span>เครื่องมือที่ปักหมุด ({favoriteTools.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {favoriteTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    onClick={() => trackRecent(tool.slug)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-white px-3 py-2 text-xs font-bold text-[#1E293B] hover:border-[#D97706] hover:text-[#0F766E] transition-colors"
                  >
                    <ToolIcon
                      name={tool.iconName}
                      className="h-3.5 w-3.5 text-[#0F766E]"
                    />
                    <span>{tool.shortName}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {recentTools.length > 0 && (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
                  <Clock className="h-4 w-4 text-[#0F766E]" />
                  <span>ใช้งานล่าสุด</span>
                </div>
                <button
                  type="button"
                  onClick={clearRecent}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  ล้างประวัติ
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    onClick={() => trackRecent(tool.slug)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors"
                  >
                    <ToolIcon
                      name={tool.iconName}
                      className="h-3.5 w-3.5 text-[#0F766E]"
                    />
                    <span>{tool.shortName}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Tools Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#1E293B]">
              {selectedCategory === "all"
                ? "เครื่องมือทั้งหมด"
                : getCategoryLabel(selectedCategory)}
            </h2>
            <p className="text-xs text-slate-500">
              แสดง {filteredTools.length} จาก {TOOLS.length} รายการ
            </p>
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
            <p className="text-base font-semibold text-[#1E293B]">
              ไม่พบเครื่องมือที่ตรงกับคำค้นหา &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-slate-500">
              ลองค้นหาด้วยคำสั้นลง หรือเลือกดูทั้งหมด
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              แสดงเครื่องมือทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const isPinned = favorites.includes(tool.slug);
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  onClick={() => trackRecent(tool.slug)}
                  className="group flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#99F6E4] hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                      <ToolIcon name={tool.iconName} className="h-6 w-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                        {getCategoryLabel(tool.category)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleTogglePin(e, tool)}
                        aria-label={
                          isPinned
                            ? `เลิกปักหมุด ${tool.shortName}`
                            : `ปักหมุด ${tool.shortName}`
                        }
                        title={isPinned ? "เลิกปักหมุด" : "ปักหมุดรายการโปรด"}
                        className={`rounded-lg p-1.5 border transition-colors cursor-pointer ${
                          isPinned
                            ? "border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]"
                            : "border-transparent text-slate-300 hover:border-[#E2E8F0] hover:text-[#D97706]"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${isPinned ? "fill-[#D97706]" : ""}`}
                        />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#1E293B] group-hover:text-[#0F766E] transition-colors">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-700">
                    {tool.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 flex-1">
                    {tool.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tool.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F0FDFA] px-2 py-0.5 text-[11px] font-medium text-[#0F766E]"
                      >
                        <Sparkles className="h-3 w-3" />
                        {hl}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-sm font-semibold text-[#0F766E]">
                    <span>เปิดใช้งานเครื่องมือ</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Trust Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              <ShieldCheck className="h-4 w-4" />
              Privacy-First Civic Utility
            </div>
            <h2 className="text-xl font-bold text-[#115E59]">
              ออกแบบให้ปลอดภัยตั้งแต่ระดับสถาปัตยกรรม
            </h2>
            <p className="text-sm leading-relaxed text-[#0F766E]">
              ไม่ว่าจะเป็นรูปสำเนาบัตรประชาชน ไฟล์ PDF เลข 13 หลัก หรือข้อความที่นำมาสแกน
              ทุกการประมวลผลเกิดขึ้นภายในเครื่องของคุณเท่านั้น ไม่ส่งข้อมูลไปยังเซิร์ฟเวอร์ใดๆ
            </p>
          </div>
          <button
            type="button"
            onClick={openModal}
            className="shrink-0 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            ดูรายละเอียดความปลอดภัย
          </button>
        </div>
      </section>

      {/* Home SEO Overview & FAQ Section */}
      <section
        aria-labelledby="home-seo-heading"
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 space-y-6"
      >
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs">
          <h2
            id="home-seo-heading"
            className="text-lg sm:text-xl font-bold text-[#1E293B]"
          >
            ครบจบในเว็บเดียว: {TOOLS.length} เครื่องมือออนไลน์ฟรีเพื่อคนไทย
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            KrobProm (ครบพร้อม) รวบรวมเครื่องมือที่คนไทยใช้จริงในชีวิตประจำวันไว้ครบทุกหมวด
            ทั้งการเตรียมเอกสารราชการอย่างปลอดภัย การเช็กสิทธิผู้บริโภคและแรงงาน การวางแผนการเงิน-ภาษี
            การจัดการไฟล์ PDF และรูปภาพ ตลอดจนเครื่องมือสำหรับนักศึกษาและคนทำงาน โดยทุกฟีเจอร์ทำงานบนเบราว์เซอร์ 100%
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TOOL_CATEGORIES.map((cat) => {
              const count = TOOLS.filter((t) => t.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setQuery("");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-left hover:border-[#99F6E4] hover:bg-[#F0FDFA]/60 transition-colors cursor-pointer"
                >
                  <div className="text-xs font-bold text-[#0F766E]">
                    {cat.shortLabel} ({count})
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs">
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
              <HelpCircle className="h-4 w-4" />
            </span>
            <h2 className="text-base sm:text-lg font-bold text-[#1E293B]">
              คำถามที่พบบ่อยเกี่ยวกับ KrobProm (ครบพร้อม)
            </h2>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {HOME_FAQS.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group py-3.5 first:pt-1 last:pb-1"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[#1E293B] hover:text-[#0F766E] transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-[#0F766E]" />
                </summary>
                <p className="mt-2.5 pr-6 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

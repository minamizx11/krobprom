"use client";

import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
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
  Flame,
  Zap,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { HOME_FAQS } from "@/lib/homeFaqs";
import { TOOL_COLLECTIONS } from "@/data/collections";
import {
  TOOL_CATEGORIES,
  getCategoryLabel,
  loadIndexedTools,
  type IndexedToolItem,
  type ToolCategory,
} from "@/data/toolMeta";
import type { ToolItem } from "@/data/tools";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { ToolIcon } from "@/components/ToolIcon";
import { useToolPreferences } from "@/lib/toolPreferences";
import { useToast } from "@/components/Toast";

const QUICK_SEARCH_CHIPS = [
  "ขีดคร่อมบัตร",
  "รูปติดบัตร",
  "ภาษี",
  "ค่าไฟ TOU",
  "กู้บ้าน",
  "PDF",
  "GPA",
  "หารค่าทริป",
];

export interface HomeClientProps {
  initialTools: ToolItem[];
  heroShortcuts: ToolItem[];
  featuredTools: ToolItem[];
  categoryCounts: Record<ToolCategory, number>;
  totalCount: number;
}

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

export function HomeClient({
  initialTools,
  heroShortcuts,
  featuredTools,
  categoryCounts,
  totalCount,
}: HomeClientProps) {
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
  const deferredQuery = useDeferredValue(query);
  const [visibleCount, setVisibleCount] = useState<number>(24);
  const [indexedTools, setIndexedTools] = useState<IndexedToolItem[] | null>(
    null
  );

  const ensureCatalogLoaded = useCallback(() => {
    if (indexedTools) return;
    loadIndexedTools().then((items) => setIndexedTools(items));
  }, [indexedTools]);

  // Preload full 1,000-tool catalog when browser is idle (or immediately if user has query/prefs)
  useEffect(() => {
    if (indexedTools) return;
    if (urlQuery || favorites.length > 0 || recent.length > 0) {
      ensureCatalogLoaded();
      return;
    }
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => ensureCatalogLoaded(), {
        timeout: 2000,
      });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => ensureCatalogLoaded(), 1200);
    return () => window.clearTimeout(timer);
  }, [indexedTools, urlQuery, favorites.length, recent.length, ensureCatalogLoaded]);

  const setQuery = (next: string) => {
    setUserQuery(next);
    setVisibleCount(24);
    if (next) ensureCatalogLoaded();
  };

  const [selectedCategory, setSelectedCategoryRaw] = useState<"all" | ToolCategory>(
    "all"
  );
  const setSelectedCategory = (next: "all" | ToolCategory) => {
    setSelectedCategoryRaw(next);
    setVisibleCount(24);
    if (next !== "all") ensureCatalogLoaded();
  };

  const toolBySlug = useMemo(() => {
    const map = new Map<string, ToolItem>();
    if (indexedTools) {
      for (const entry of indexedTools) {
        map.set(entry.tool.slug, entry.tool);
      }
    } else {
      for (const t of [...initialTools, ...heroShortcuts, ...featuredTools]) {
        map.set(t.slug, t);
      }
    }
    return map;
  }, [indexedTools, initialTools, heroShortcuts, featuredTools]);

  const favoriteTools = useMemo(
    () =>
      favorites
        .map((slug) => toolBySlug.get(slug))
        .filter((t): t is ToolItem => Boolean(t)),
    [favorites, toolBySlug]
  );

  const recentTools = useMemo(
    () =>
      recent
        .map((slug) => toolBySlug.get(slug))
        .filter((t): t is ToolItem => Boolean(t)),
    [recent, toolBySlug]
  );

  const filteredTools = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!indexedTools) {
      if (!q && selectedCategory === "all") return initialTools;
      return initialTools.filter((tool) => {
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
    }

    if (!q && selectedCategory === "all") {
      return indexedTools.map((entry) => entry.tool);
    }

    const out: ToolItem[] = [];
    for (const entry of indexedTools) {
      if (selectedCategory !== "all" && entry.tool.category !== selectedCategory) {
        continue;
      }
      if (!q || entry.searchText.includes(q)) {
        out.push(entry.tool);
      }
    }
    return out;
  }, [deferredQuery, selectedCategory, indexedTools, initialTools]);

  const displayedTotal =
    !indexedTools && !deferredQuery.trim()
      ? selectedCategory === "all"
        ? totalCount
        : categoryCounts[selectedCategory] ?? filteredTools.length
      : filteredTools.length;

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
      {/* Liquid Glass Bento Hero Section */}
      <section className="ambient-hero-bg overflow-hidden border-b border-[#E2E8F0]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-14">
          <div className="grid items-center gap-7 lg:grid-cols-12">
            {/* Left Column: Headline, Search, Quick Chips */}
            <div className="min-w-0 lg:col-span-7 space-y-5">
              <button
                type="button"
                onClick={openModal}
                className="liquid-glass inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-2 text-[11px] sm:text-xs font-semibold text-[#0F766E] hover:scale-[1.01] transition-transform cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                <span className="truncate">ประมวลผลฝั่ง Client-side 100% • ไม่อัปโหลดไฟล์</span>
              </button>

              <h1 className="text-[1.75rem] sm:text-5xl font-extrabold tracking-tight text-[#1E293B] leading-[1.3] text-balance">
                เรื่องเอกสาร ราชการ และ
                <span className="whitespace-nowrap">ชีวิตประจำวัน</span>{" "}
                <span className="bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#D97706] bg-clip-text text-transparent">
                  จัดการให้ครบพร้อม
                  <span className="whitespace-nowrap">ในที่เดียว</span>
                </span>
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                รวม{" "}
                <strong className="font-bold text-[#1E293B] tabular-nums">
                  {totalCount} เครื่องมือฟรี
                </strong>{" "}
                ที่ใช้งานได้ทันทีในเบราว์เซอร์ ตั้งแต่ขีดคร่อมสำเนาบัตร จัดรูปติดบัตร
                จัดการ PDF ภาษีเงินได้ ผ่อนบ้าน/รถ ค่าไฟ TOU ไปจนถึงเครื่องมือเรียนและวัยทำงาน
              </p>

              {/* Liquid Glass Search Bar */}
              <div className="space-y-3 pt-1">
                <div className="liquid-glass relative rounded-2xl p-1.5 transition-shadow focus-within:ring-2 focus-within:ring-[#0F766E]/30 focus-within:border-[#0F766E]/50">
                  <Search
                    className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0F766E]"
                    strokeWidth={1.75}
                  />
                  <input
                    id="home-tool-search"
                    name="q"
                    type="search"
                    value={query}
                    onFocus={ensureCatalogLoaded}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="ค้นหาเครื่องมือ เช่น ขีดคร่อมบัตร, ภาษี, PDF, GPA..."
                    aria-label="ค้นหาเครื่องมือ"
                    className="w-full rounded-xl bg-transparent py-3 pl-12 pr-12 sm:pr-20 text-sm sm:text-base text-[#1E293B] placeholder:text-slate-500 focus:outline-none"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="ล้างคำค้นหา"
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  ) : (
                    <span className="pointer-events-none hidden sm:inline-flex items-center rounded-lg border border-[#CBD5E1] bg-white/90 px-2 py-1 text-[11px] font-semibold text-slate-600 absolute right-3.5 top-1/2 -translate-y-1/2">
                      Ctrl K
                    </span>
                  )}
                </div>

                {/* Quick Search Suggestion Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600 mr-0.5">
                    ค้นหายอดฮิต:
                  </span>
                  {QUICK_SEARCH_CHIPS.map((chip) => {
                    const isActiveChip = query.trim() === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          setQuery(isActiveChip ? "" : chip);
                          setSelectedCategory("all");
                        }}
                        className={`min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                          isActiveChip
                            ? "border-[#0F766E] bg-[#0F766E] text-white shadow-xs"
                            : "border-[#E2E8F0] bg-white/90 text-slate-700 hover:border-[#99F6E4] hover:bg-[#F0FDFA] hover:text-[#0F766E]"
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Liquid Glass Bento Quick-Launch Panel */}
            <div className="min-w-0 lg:col-span-5 space-y-3.5">
              {/* Live KPI Stats Row */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                <div className="liquid-glass min-w-0 rounded-2xl p-2.5 sm:p-3.5 text-center">
                  <p className="text-lg sm:text-2xl font-extrabold text-[#0F766E] tabular-nums">
                    {totalCount}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600 mt-0.5 leading-relaxed truncate">
                    เครื่องมือพร้อมใช้
                  </p>
                </div>
                <div className="liquid-glass min-w-0 rounded-2xl p-2.5 sm:p-3.5 text-center">
                  <p className="text-lg sm:text-2xl font-extrabold text-[#1E293B] tabular-nums">
                    100%
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600 mt-0.5 leading-relaxed truncate">
                    Client-side
                  </p>
                </div>
                <div className="liquid-glass min-w-0 rounded-2xl p-2.5 sm:p-3.5 text-center">
                  <p className="text-lg sm:text-2xl font-extrabold text-[#D97706] tabular-nums">
                    0 ฿
                  </p>
                  <p className="text-[11px] font-semibold text-slate-600 mt-0.5 leading-relaxed truncate">
                    ฟรีไม่ต้องล็อกอิน
                  </p>
                </div>
              </div>

              {/* Quick Launch 2x2 Bento */}
              <div className="liquid-glass rounded-3xl p-4 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E293B]">
                    <Zap className="h-3.5 w-3.5 text-[#D97706]" strokeWidth={1.75} />
                    ทางลัดใช้งานบ่อย
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E]">
                    <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
                    เปิดใช้ทันที
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {heroShortcuts.map((tool) => (
                    <Link
                      key={tool.id}
                      href={tool.href}
                      prefetch={false}
                      onClick={() => trackRecent(tool.slug)}
                      className="group flex flex-col justify-between rounded-2xl border border-white/80 bg-white/85 p-3.5 hover:border-[#99F6E4] hover:bg-[#F0FDFA]/90 hover:-translate-y-0.5 active:scale-[0.98] transition-all shadow-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                          <ToolIcon name={tool.iconName} className="h-4 w-4" />
                        </div>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-slate-300 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all"
                          strokeWidth={1.75}
                        />
                      </div>
                      <div className="mt-2.5">
                        <p className="text-xs font-bold text-[#1E293B] group-hover:text-[#0F766E] line-clamp-1 leading-relaxed">
                          {tool.shortName}
                        </p>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {tool.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Liquid Glass Category Filter Bar (Horizontal scroll on mobile, wrap on desktop) */}
          <div className="mt-7">
            <div
              className="liquid-glass flex sm:inline-flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap rounded-2xl p-1.5 w-full sm:w-auto"
              role="tablist"
              aria-label="หมวดหมู่เครื่องมือ"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
                className={`shrink-0 whitespace-nowrap min-h-[44px] rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer tabular-nums ${
                  selectedCategory === "all"
                    ? "bg-[#0F766E] text-white shadow-[0_6px_16px_-4px_rgba(15,118,110,0.45)]"
                    : "text-slate-600 hover:bg-white/70 hover:text-[#0F766E]"
                }`}
              >
                ทั้งหมด ({totalCount})
              </button>
              {TOOL_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.id] ?? 0;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`shrink-0 whitespace-nowrap min-h-[44px] rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer tabular-nums ${
                      active
                        ? "bg-[#0F766E] text-white shadow-[0_6px_16px_-4px_rgba(15,118,110,0.45)]"
                        : "text-slate-600 hover:bg-white/70 hover:text-[#0F766E]"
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

      {/* Favorites & Recently Used Quick Bars */}
      {(favoriteTools.length > 0 || recentTools.length > 0) && !query && (
        <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 space-y-4">
          {favoriteTools.length > 0 && (
            <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/80 backdrop-blur-md p-4 sm:p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#B45309]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" strokeWidth={1.75} />
                <span className="tabular-nums">เครื่องมือที่ปักหมุด ({favoriteTools.length})</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {favoriteTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    prefetch={false}
                    onClick={() => trackRecent(tool.slug)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#FDE68A] bg-white px-3.5 py-2 text-xs font-bold text-[#1E293B] hover:border-[#D97706] hover:text-[#0F766E] transition-colors"
                  >
                    <ToolIcon name={tool.iconName} className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span>{tool.shortName}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {recentTools.length > 0 && (
            <div className="liquid-glass-card rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
                  <Clock className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
                  <span>ใช้งานล่าสุด</span>
                </div>
                <button
                  type="button"
                  onClick={clearRecent}
                  className="text-xs font-semibold text-slate-600 hover:text-[#0F766E] cursor-pointer"
                >
                  ล้างประวัติ
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentTools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    prefetch={false}
                    onClick={() => trackRecent(tool.slug)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors"
                  >
                    <ToolIcon name={tool.iconName} className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span>{tool.shortName}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Curated Featured Spotlight (only on default view) */}
      {selectedCategory === "all" && !query && (
        <section className="mx-auto max-w-6xl px-4 pt-9 sm:px-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]">
                <Flame className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed">
                  เครื่องมือแนะนำยอดนิยม
                </h2>
                <p className="text-xs text-slate-500">
                  คัดสรรเครื่องมือที่คนไทยนิยมใช้บ่อยที่สุดในแต่ละหมวด
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTools.map((tool) => (
              <Link
                key={`featured-${tool.id}`}
                href={tool.href}
                prefetch={false}
                onClick={() => trackRecent(tool.slug)}
                className="liquid-glass-card group flex items-center gap-3.5 rounded-2xl p-4 hover:-translate-y-0.5 active:scale-[0.99]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1] border border-[#99F6E4] text-[#0F766E] group-hover:from-[#0F766E] group-hover:to-[#115E59] group-hover:text-white transition-all">
                  <ToolIcon name={tool.iconName} className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-[#FFFBEB] border border-[#FDE68A] px-1.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                      ยอดนิยม
                    </span>
                    <span className="truncate text-[11px] font-medium text-slate-600">
                      {getCategoryLabel(tool.category)}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate text-sm font-bold text-[#1E293B] group-hover:text-[#0F766E] leading-relaxed">
                    {tool.name}
                  </h3>
                  <p className="truncate text-xs text-slate-500">{tool.tagline}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all"
                  strokeWidth={1.75}
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Main Tools Grid */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#1E293B] leading-relaxed">
              {selectedCategory === "all"
                ? "เครื่องมือทั้งหมด"
                : getCategoryLabel(selectedCategory)}
            </h2>
            <p className="text-xs text-slate-600 tabular-nums">
              แสดง {displayedTotal} จาก {totalCount} รายการ
            </p>
          </div>
          {(query || selectedCategory !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
            >
              ล้างตัวกรองทั้งหมด
            </button>
          )}
        </div>

        {filteredTools.length === 0 ? (
          <div className="liquid-glass-card rounded-3xl p-10 text-center">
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
              className="mt-4 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              แสดงเครื่องมือทั้งหมด
            </button>
          </div>
        ) : (
          <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.slice(0, visibleCount).map((tool) => {
              const isPinned = favorites.includes(tool.slug);
              return (
                <Link
                  key={tool.id}
                  href={tool.href}
                  prefetch={false}
                  onClick={() => trackRecent(tool.slug)}
                  className="liquid-glass-card group flex flex-col rounded-2xl p-5 sm:p-6 hover:-translate-y-1 active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#99F6E4] bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1]/70 text-[#0F766E] group-hover:from-[#0F766E] group-hover:to-[#115E59] group-hover:text-white transition-all">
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
                        className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                          isPinned
                            ? "border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]"
                            : "border-transparent text-slate-300 hover:border-[#E2E8F0] hover:text-[#D97706]"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${isPinned ? "fill-[#D97706]" : ""}`}
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-4 text-base sm:text-lg font-bold text-[#1E293B] group-hover:text-[#0F766E] transition-colors leading-relaxed">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 leading-relaxed">
                    {tool.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 flex-1">
                    {tool.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tool.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F0FDFA] border border-[#99F6E4]/60 px-2 py-0.5 text-[11px] font-medium text-[#0F766E]"
                      >
                        <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                        {hl}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-sm font-semibold text-[#0F766E]">
                    <span>เปิดใช้งานเครื่องมือ</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
          {displayedTotal > visibleCount && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  ensureCatalogLoaded();
                  setVisibleCount((prev) => prev + 24);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#115E59] transition-colors cursor-pointer tabular-nums"
              >
                โหลดเพิ่มอีก 24 รายการ (เหลืออีก {displayedTotal - visibleCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  ensureCatalogLoaded();
                  setVisibleCount(displayedTotal);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer tabular-nums"
              >
                แสดงทั้งหมด ({displayedTotal} รายการ)
              </button>
            </div>
          )}
          </>
        )}
      </section>

      {/* Scenario Collections Spotlight */}
      {selectedCategory === "all" && !query && (
        <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]">
                <Layers className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed">
                  ชุดเครื่องมือตามสถานการณ์
                </h2>
                <p className="text-xs text-slate-600">
                  ทำตามทีละขั้นพร้อมเช็กลิสต์ความคืบหน้า จบงานไวไม่ลืมขั้นตอน
                </p>
              </div>
            </div>
            <Link
              href="/collections"
              prefetch={false}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
            >
              ดูทั้ง {TOOL_COLLECTIONS.length} ชุด
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                prefetch={false}
                className="liquid-glass-card group flex flex-col rounded-2xl p-4 sm:p-5 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                    {col.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                    {col.steps.length} ขั้นตอน
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-[#1E293B] group-hover:text-[#0F766E] leading-snug">
                  {col.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-600 leading-relaxed flex-1">
                  {col.subtitle}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-2.5 text-xs font-semibold text-[#0F766E]">
                  <span>เริ่มทำตามสเต็ป</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Privacy-First Trust Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-[#99F6E4] bg-gradient-to-br from-[#F0FDFA] via-white to-[#FFFBEB]/60 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
              Privacy-First Civic Utility
            </div>
            <h2 className="text-xl font-bold text-[#115E59] leading-relaxed">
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
            className="shrink-0 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(15,118,110,0.5)] hover:bg-[#115E59] transition-colors cursor-pointer"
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
        <div className="liquid-glass-card rounded-3xl p-6 sm:p-8">
          <h2
            id="home-seo-heading"
            className="text-lg sm:text-xl font-bold text-[#1E293B] leading-relaxed"
          >
            ครบจบในเว็บเดียว:{" "}
            <span className="tabular-nums">{totalCount}</span>{" "}
            เครื่องมือออนไลน์ฟรีเพื่อคนไทย
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            KrobProm (ครบพร้อม) รวบรวมเครื่องมือที่คนไทยใช้จริงในชีวิตประจำวันไว้ครบทุกหมวด
            ทั้งการเตรียมเอกสารราชการอย่างปลอดภัย การเช็กสิทธิผู้บริโภคและแรงงาน การวางแผนการเงิน-ภาษี
            การจัดการไฟล์ PDF และรูปภาพ ตลอดจนเครื่องมือสำหรับนักศึกษาและคนทำงาน โดยทุกฟีเจอร์ทำงานบนเบราว์เซอร์ 100%
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {TOOL_CATEGORIES.map((cat) => {
              const count = categoryCounts[cat.id] ?? 0;
              return (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.id}`}
                  prefetch={false}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-left hover:border-[#99F6E4] hover:bg-[#F0FDFA]/70 transition-colors"
                >
                  <div className="text-xs font-bold text-[#0F766E] tabular-nums">
                    {cat.shortLabel} ({count})
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="liquid-glass-card rounded-3xl p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
              <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <h2 className="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed">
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
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-[#1E293B] hover:text-[#0F766E] transition-colors leading-relaxed">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-[#0F766E]"
                    strokeWidth={1.75}
                  />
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

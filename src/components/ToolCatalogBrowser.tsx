"use client";

import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  TOOL_CATEGORIES,
  getCategoryLabel,
  loadIndexedTools,
  type IndexedToolItem,
  type ToolCategory,
} from "@/data/toolMeta";
import type { ToolItem } from "@/data/tools";
import { ToolIcon } from "@/components/ToolIcon";
import { useToolPreferences } from "@/lib/toolPreferences";
import { useToast } from "@/components/Toast";

type AudienceFilter = "all" | "flagship" | "student" | "work";
type SortOrder = "recommended" | "alpha";

const PAGE_SIZE = 24;

function getToolGroup(tool: ToolItem): Exclude<AudienceFilter, "all"> {
  if (tool.slug.startsWith("stu-")) return "student";
  if (tool.slug.startsWith("wrk-")) return "work";
  return "flagship";
}

export interface ToolCatalogBrowserProps {
  initialTools: ToolItem[];
  totalCount: number;
  lockedCategory?: ToolCategory;
  categoryCounts?: Record<ToolCategory, number>;
}

export function ToolCatalogBrowser({
  initialTools,
  totalCount,
  lockedCategory,
  categoryCounts,
}: ToolCatalogBrowserProps) {
  const { showToast } = useToast();
  const { favorites, toggleFavorite, trackRecent } = useToolPreferences();

  const [query, setQueryRaw] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [selectedCategory, setSelectedCategoryRaw] = useState<
    "all" | ToolCategory
  >(lockedCategory ?? "all");
  const [audience, setAudienceRaw] = useState<AudienceFilter>("all");
  const [sortOrder, setSortOrderRaw] = useState<SortOrder>("recommended");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [indexedTools, setIndexedTools] = useState<IndexedToolItem[] | null>(
    null
  );

  const ensureLoaded = useCallback(() => {
    if (indexedTools) return;
    loadIndexedTools().then((items) => setIndexedTools(items));
  }, [indexedTools]);

  useEffect(() => {
    if (indexedTools) return;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(() => ensureLoaded(), { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => ensureLoaded(), 1000);
    return () => window.clearTimeout(timer);
  }, [indexedTools, ensureLoaded]);

  const setQuery = (next: string) => {
    setQueryRaw(next);
    setVisibleCount(PAGE_SIZE);
    if (next) ensureLoaded();
  };

  const setSelectedCategory = (next: "all" | ToolCategory) => {
    setSelectedCategoryRaw(next);
    setVisibleCount(PAGE_SIZE);
    ensureLoaded();
  };

  const setAudience = (next: AudienceFilter) => {
    setAudienceRaw(next);
    setVisibleCount(PAGE_SIZE);
    ensureLoaded();
  };

  const setSortOrder = (next: SortOrder) => {
    setSortOrderRaw(next);
    setVisibleCount(PAGE_SIZE);
    ensureLoaded();
  };

  const activeCategory = lockedCategory ?? selectedCategory;

  const filteredTools = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    let list: ToolItem[];

    if (!indexedTools) {
      list = initialTools.filter((tool) => {
        if (activeCategory !== "all" && tool.category !== activeCategory) {
          return false;
        }
        if (audience !== "all" && getToolGroup(tool) !== audience) {
          return false;
        }
        if (!q) return true;
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.tagline.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.keywords.some((kw) => kw.toLowerCase().includes(q))
        );
      });
    } else {
      list = [];
      for (const entry of indexedTools) {
        if (
          activeCategory !== "all" &&
          entry.tool.category !== activeCategory
        ) {
          continue;
        }
        if (audience !== "all" && getToolGroup(entry.tool) !== audience) {
          continue;
        }
        if (!q || entry.searchText.includes(q)) {
          list.push(entry.tool);
        }
      }
    }

    if (sortOrder === "alpha") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, "th"));
    }
    return list;
  }, [
    deferredQuery,
    indexedTools,
    initialTools,
    activeCategory,
    audience,
    sortOrder,
  ]);

  const isDefaultFilter =
    !deferredQuery.trim() && audience === "all" && sortOrder === "recommended";

  const displayedTotal =
    !indexedTools && isDefaultFilter
      ? activeCategory === "all"
        ? totalCount
        : (categoryCounts?.[activeCategory] ?? totalCount)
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

  const hasAnyFilter =
    Boolean(query.trim()) ||
    audience !== "all" ||
    sortOrder !== "recommended" ||
    (!lockedCategory && selectedCategory !== "all");

  return (
    <div className="space-y-6">
      {/* Search + Sub-Filters Bar */}
      <div className="liquid-glass-card rounded-3xl p-4 sm:p-6 space-y-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F766E]"
            strokeWidth={1.75}
          />
          <input
            id="catalog-search-input"
            name="catalogQuery"
            type="search"
            value={query}
            onFocus={ensureLoaded}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lockedCategory
                ? `ค้นหาในหมวด ${getCategoryLabel(lockedCategory)}...`
                : `ค้นหาจาก ${totalCount} เครื่องมือ เช่น ภาษี, PDF, GPA, พร้อมเพย์...`
            }
            aria-label="ค้นหาเครื่องมือ"
            className="w-full min-h-[46px] rounded-2xl border border-[#CBD5E1] bg-white pl-11 pr-11 text-sm sm:text-base text-[#1E293B] placeholder:text-slate-500 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="ล้างคำค้นหา"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>

        {/* Optional Category Switcher (when on /tools hub) */}
        {!lockedCategory && (
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
            role="tablist"
            aria-label="กรองตามหมวดหมู่"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                selectedCategory === "all"
                  ? "bg-[#0F766E] text-white"
                  : "border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E]"
              }`}
            >
              ทั้งหมด ({totalCount})
            </button>
            {TOOL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                    active
                      ? "bg-[#0F766E] text-white"
                      : "border border-[#E2E8F0] bg-white text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E]"
                  }`}
                >
                  {cat.shortLabel} ({categoryCounts?.[cat.id] ?? 0})
                </button>
              );
            })}
          </div>
        )}

        {/* Group Filter + Sort Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
              กลุ่ม:
            </span>
            {(
              [
                { id: "all", label: "ทั้งหมด" },
                { id: "flagship", label: "Flagship" },
                { id: "student", label: "วัยเรียน" },
                { id: "work", label: "วัยทำงาน" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAudience(opt.id)}
                className={`min-h-[36px] rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  audience === opt.id
                    ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                    : "border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="catalog-sort-select"
              className="text-xs font-semibold text-slate-600"
            >
              เรียงตาม:
            </label>
            <select
              id="catalog-sort-select"
              name="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="min-h-[38px] rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none cursor-pointer"
            >
              <option value="recommended">แนะนำ</option>
              <option value="alpha">ก–ฮ (ตัวอักษร)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Count & Reset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
          พบ{" "}
          <strong className="font-bold text-[#1E293B]">{displayedTotal}</strong>{" "}
          เครื่องมือ
        </p>
        {hasAnyFilter && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setAudience("all");
              setSortOrder("recommended");
              if (!lockedCategory) setSelectedCategory("all");
            }}
            className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E] cursor-pointer"
          >
            ล้างตัวกรองทั้งหมด
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredTools.length === 0 ? (
        <div className="liquid-glass-card rounded-3xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#1E293B]">
            ไม่พบเครื่องมือที่ตรงกับเงื่อนไขที่เลือก
          </p>
          <p className="text-sm text-slate-600">
            ลองเปลี่ยนคำค้นหา หรือรีเซ็ตตัวกรองเพื่อดูเครื่องมือทั้งหมด
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setAudience("all");
              setSortOrder("recommended");
              if (!lockedCategory) setSelectedCategory("all");
            }}
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            แสดงเครื่องมือทั้งหมด
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.slice(0, visibleCount).map((tool) => {
              const isPinned = favorites.includes(tool.slug);
              const group = getToolGroup(tool);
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
                        {group === "flagship"
                          ? "Flagship"
                          : group === "student"
                            ? "วัยเรียน"
                            : "วัยทำงาน"}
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
                            : "border-transparent text-slate-400 hover:border-[#E2E8F0] hover:text-[#D97706]"
                        }`}
                      >
                        <Star
                          className={`h-4 w-4 ${isPinned ? "fill-[#D97706]" : ""}`}
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-4 text-base sm:text-lg font-bold text-[#1E293B] group-hover:text-[#0F766E] transition-colors leading-relaxed">
                    {tool.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-slate-700 leading-relaxed">
                    {tool.tagline}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 flex-1 line-clamp-2">
                    {tool.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tool.highlights.slice(0, 2).map((hl) => (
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
            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  ensureLoaded();
                  setVisibleCount((prev) => prev + PAGE_SIZE);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#115E59] transition-colors cursor-pointer tabular-nums"
              >
                โหลดเพิ่มอีก {PAGE_SIZE} รายการ (เหลืออีก{" "}
                {displayedTotal - visibleCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  ensureLoaded();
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
    </div>
  );
}

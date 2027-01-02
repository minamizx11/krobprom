"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Sparkles,
  Star,
  Trash2,
  Bookmark,
} from "lucide-react";
import { getCategoryLabel, loadAllTools } from "@/data/toolMeta";
import type { ToolItem } from "@/data/tools";
import { ToolIcon } from "@/components/ToolIcon";
import { useToolPreferences } from "@/lib/toolPreferences";
import { useToast } from "@/components/Toast";

export function SavedClient({
  recommendedTools,
}: {
  recommendedTools: ToolItem[];
}) {
  const { showToast } = useToast();
  const { favorites, recent, toggleFavorite, trackRecent, clearRecent } =
    useToolPreferences();
  const [allTools, setAllTools] = useState<ToolItem[] | null>(null);

  useEffect(() => {
    if (allTools) return;
    if (favorites.length === 0 && recent.length === 0) return;
    let active = true;
    loadAllTools().then((list) => {
      if (active) setAllTools(list);
    });
    return () => {
      active = false;
    };
  }, [allTools, favorites.length, recent.length]);

  const bySlug = useMemo(() => {
    const map = new Map<string, ToolItem>();
    for (const t of recommendedTools) map.set(t.slug, t);
    if (allTools) {
      for (const t of allTools) map.set(t.slug, t);
    }
    return map;
  }, [allTools, recommendedTools]);

  const favoriteTools = useMemo(
    () =>
      favorites
        .map((slug) => bySlug.get(slug))
        .filter((t): t is ToolItem => Boolean(t)),
    [favorites, bySlug]
  );

  const recentTools = useMemo(
    () =>
      recent
        .slice(0, 10)
        .map((slug) => bySlug.get(slug))
        .filter((t): t is ToolItem => Boolean(t)),
    [recent, bySlug]
  );

  const handleUnpin = (e: React.MouseEvent, tool: ToolItem) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(tool.slug);
    showToast(`นำ "${tool.shortName}" ออกจากรายการที่บันทึกไว้แล้ว`, "info");
  };

  const handlePinRecommended = (e: React.MouseEvent, tool: ToolItem) => {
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
    <div className="space-y-8">
      {/* Section 1: Favorites */}
      <section aria-labelledby="saved-favorites-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#FDE68A] bg-[#FFFBEB] text-[#D97706]">
              <Star className="h-4 w-4 fill-[#D97706]" strokeWidth={1.75} />
            </span>
            <div>
              <h2
                id="saved-favorites-heading"
                className="text-lg font-bold text-[#1E293B] tabular-nums"
              >
                รายการที่ปักหมุดไว้ ({favorites.length})
              </h2>
              <p className="text-xs text-slate-600">
                เก็บไว้เฉพาะในเบราว์เซอร์เครื่องนี้ เปิดใช้งานซ้ำได้ทันที
              </p>
            </div>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="text-center max-w-lg mx-auto space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]">
                <Bookmark className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#1E293B]">
                ยังไม่มีเครื่องมือที่ปักหมุดไว้
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                กดปุ่มรูปดาว (ปักหมุด) บนเครื่องมือที่ใช้บ่อยเพื่อบันทึกไว้ที่นี่
                หรือลองเริ่มจาก 6 เครื่องมือยอดนิยมด้านล่างได้เลย
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {recommendedTools.map((tool) => (
                <Link
                  key={`rec-${tool.id}`}
                  href={tool.href}
                  prefetch={false}
                  onClick={() => trackRecent(tool.slug)}
                  className="group flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 hover:border-[#99F6E4] hover:bg-[#F0FDFA]/70 transition-all"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#1E293B] group-hover:text-[#0F766E]">
                      {tool.shortName}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 leading-relaxed">
                      {tool.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handlePinRecommended(e, tool)}
                    aria-label={`ปักหมุด ${tool.shortName}`}
                    title="ปักหมุดรายการนี้"
                    className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-[#FFFBEB] hover:text-[#D97706] transition-colors cursor-pointer"
                  >
                    <Star className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </Link>
              ))}
            </div>
          </div>
        ) : favoriteTools.length === 0 ? (
          <div className="liquid-glass-card rounded-2xl p-6 text-center text-sm text-slate-600">
            กำลังโหลดรายการที่ปักหมุดไว้...
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteTools.map((tool) => (
              <Link
                key={`fav-${tool.id}`}
                href={tool.href}
                prefetch={false}
                onClick={() => trackRecent(tool.slug)}
                className="liquid-glass-card group flex flex-col rounded-2xl p-5 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                    <ToolIcon name={tool.iconName} className="h-5 w-5" />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleUnpin(e, tool)}
                    aria-label={`ถอนหมุด ${tool.shortName}`}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-xs font-semibold text-[#B45309] hover:bg-amber-100 transition-colors cursor-pointer"
                  >
                    <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                    ถอนหมุด
                  </button>
                </div>
                <span className="mt-3 text-[11px] font-semibold text-[#0F766E]">
                  {getCategoryLabel(tool.category)}
                </span>
                <h3 className="mt-0.5 text-base font-bold text-[#1E293B] group-hover:text-[#0F766E]">
                  {tool.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed flex-1 line-clamp-2">
                  {tool.tagline}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs font-semibold text-[#0F766E]">
                  <span>เปิดใช้งาน</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Recent Tools (Up to 10) */}
      <section aria-labelledby="saved-recent-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]">
              <Clock className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h2
                id="saved-recent-heading"
                className="text-lg font-bold text-[#1E293B] tabular-nums"
              >
                ใช้งานล่าสุด ({Math.min(recent.length, 10)})
              </h2>
              <p className="text-xs text-slate-600">
                แสดงสูงสุด 10 เครื่องมือที่คุณเปิดใช้งานล่าสุด
              </p>
            </div>
          </div>

          {recent.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearRecent();
                showToast("ล้างประวัติการใช้งานล่าสุดแล้ว", "info");
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              ล้างประวัติ
            </button>
          )}
        </div>

        {recent.length === 0 ? (
          <div className="liquid-glass-card rounded-2xl p-6 text-center space-y-2">
            <p className="text-sm font-semibold text-[#1E293B]">
              ยังไม่มีประวัติการใช้งานล่าสุด
            </p>
            <p className="text-xs text-slate-600">
              เมื่อคุณเปิดใช้งานเครื่องมือใดๆ ระบบจะจดจำไว้ในเครื่องของคุณให้อัตโนมัติ
            </p>
            <div className="pt-2">
              <Link
                href="/tools"
                prefetch={false}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                เลือกดูเครื่องมือทั้งหมด
              </Link>
            </div>
          </div>
        ) : recentTools.length === 0 ? (
          <div className="liquid-glass-card rounded-2xl p-6 text-center text-sm text-slate-600">
            กำลังโหลดประวัติใช้งานล่าสุด...
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {recentTools.map((tool, index) => (
              <Link
                key={`recent-${tool.id}`}
                href={tool.href}
                prefetch={false}
                onClick={() => trackRecent(tool.slug)}
                className="liquid-glass-card group flex items-center gap-3.5 rounded-2xl p-4 hover:-translate-y-0.5 transition-all"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold text-slate-600 tabular-nums">
                  {index + 1}
                </span>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                  <ToolIcon name={tool.iconName} className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#1E293B] group-hover:text-[#0F766E]">
                    {tool.name}
                  </p>
                  <p className="truncate text-xs text-slate-600">
                    {tool.tagline}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

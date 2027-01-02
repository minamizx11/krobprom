"use client";

import React, { useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  HelpCircle,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Star,
  Share2,
} from "lucide-react";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { useToast } from "@/components/Toast";
import { ToolIcon } from "@/components/ToolIcon";
import { TOOLS } from "@/data/tools";
import { recordRecentTool, useToolPreferences } from "@/lib/toolPreferences";
import {
  buildToolJsonLd,
  getCategoryLabel,
  getRelatedTools,
  getToolByPathname,
  getToolFaqs,
} from "@/lib/toolSeo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.online";

interface ToolShellProps {
  categoryLabel: string;
  title: string;
  description: string;
  clientSideNote?: boolean;
  disclaimer?: string;
  children: React.ReactNode;
}

export function ToolShell({
  categoryLabel,
  title,
  description,
  clientSideNote = true,
  disclaimer,
  children,
}: ToolShellProps) {
  const { openModal } = usePrivacyModal();
  const { showToast } = useToast();
  const { favorites, toggleFavorite } = useToolPreferences();
  const pathname = usePathname();

  const currentTool = useMemo(() => getToolByPathname(pathname), [pathname]);
  const isPinned = currentTool ? favorites.includes(currentTool.slug) : false;

  const relatedTools = useMemo(
    () => (currentTool ? getRelatedTools(currentTool, 6) : []),
    [currentTool]
  );

  const faqs = useMemo(
    () => (currentTool ? getToolFaqs(currentTool) : []),
    [currentTool]
  );

  const jsonLdString = useMemo(() => {
    if (!currentTool) return null;
    const schema = buildToolJsonLd(currentTool, faqs, SITE_URL);
    return JSON.stringify(schema).replace(/</g, "\\u003c");
  }, [currentTool, faqs]);

  useEffect(() => {
    if (currentTool?.slug) {
      recordRecentTool(currentTool.slug);
    }
  }, [currentTool?.slug]);

  const handlePin = () => {
    if (!currentTool) return;
    const pinned = toggleFavorite(currentTool.slug);
    showToast(
      pinned
        ? `ปักหมุด "${currentTool.shortName}" ไว้ในรายการโปรดแล้ว`
        : `นำ "${currentTool.shortName}" ออกจากรายการโปรดแล้ว`,
      "info"
    );
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    try {
      const hasParams = window.location.search.length > 1;
      await navigator.clipboard.writeText(window.location.href);
      showToast(
        hasParams
          ? "คัดลอกลิงก์พร้อมค่าที่กรอกแล้ว"
          : "คัดลอกลิงก์เครื่องมือนี้แล้ว",
        "success"
      );
    } catch {
      showToast("ไม่สามารถคัดลอกลิงก์ได้", "warning");
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-9">
      {jsonLdString && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      )}

      {/* Top Utility Bar: Breadcrumb & Zero-Upload Pill */}
      <div className="no-print mb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-2">
        <nav
          aria-label="เส้นทางหน้า"
          className="flex flex-wrap items-center gap-2 min-w-0"
        >
          <Link
            href="/"
            prefetch={false}
            className="liquid-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-[#0F766E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            หน้าหลัก
          </Link>
          {currentTool && (
            <div className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
              <span>/</span>
              <Link
                href={`/categories/${currentTool.category}`}
                prefetch={false}
                className="shrink-0 font-semibold text-slate-600 hover:text-[#0F766E] transition-colors"
              >
                {getCategoryLabel(currentTool.category)}
              </Link>
              <span>/</span>
              <span className="truncate text-slate-600 font-medium">
                {currentTool.shortName}
              </span>
            </div>
          )}
        </nav>

        {clientSideNote && (
          <button
            type="button"
            onClick={openModal}
            className="liquid-glass inline-flex min-h-[44px] max-w-full items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:scale-[1.01] transition-transform cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
            ประมวลผลในเครื่องคุณ 100% (Zero Upload)
          </button>
        )}
      </div>

      {/* Liquid Glass Ambient Header Card */}
      <div className="no-print ambient-hero-bg mb-5 sm:mb-6 overflow-hidden rounded-3xl border border-[#E2E8F0] p-4 sm:p-7 shadow-[0_12px_32px_-16px_rgba(15,23,42,0.12)]">
        <div className="flex flex-col gap-3.5 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4 min-w-0">
            {currentTool && (
              <div className="hidden sm:flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#115E59] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_8px_20px_-6px_rgba(15,118,110,0.45)]">
                <ToolIcon name={currentTool.iconName} className="h-7 w-7" />
              </div>
            )}
            <div className="min-w-0">
              {currentTool ? (
                <Link
                  href={`/categories/${currentTool.category}`}
                  prefetch={false}
                  className="inline-block rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-3 py-0.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
                >
                  {categoryLabel}
                </Link>
              ) : (
                <span className="inline-block rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-3 py-0.5 text-xs font-semibold text-[#0F766E]">
                  {categoryLabel}
                </span>
              )}
              <h1 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B] leading-[1.28]">
                {title}
              </h1>
              <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          </div>

          {/* Pin & Share Quick Actions */}
          <div className="flex shrink-0 items-center gap-2">
            {currentTool && (
              <button
                type="button"
                onClick={handlePin}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isPinned
                    ? "border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]"
                    : "liquid-glass text-slate-600 hover:text-[#D97706]"
                }`}
              >
                <Star
                  className={`h-4 w-4 ${isPinned ? "fill-[#D97706] text-[#D97706]" : ""}`}
                  strokeWidth={1.75}
                />
                <span>{isPinned ? "ปักหมุดแล้ว" : "ปักหมุด"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="liquid-glass inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <Share2 className="h-4 w-4" strokeWidth={1.75} />
              <span>แชร์</span>
            </button>
          </div>
        </div>

        {currentTool && currentTool.highlights.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {currentTool.highlights.map((hl) => (
              <span
                key={hl}
                className="inline-flex items-center gap-1 rounded-lg border border-[#99F6E4]/70 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]"
              >
                <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                {hl}
              </span>
            ))}
          </div>
        )}

        {disclaimer && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#FDE68A] bg-[#FFFBEB]/90 px-4 py-3 text-xs leading-relaxed text-amber-950">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" strokeWidth={1.75} />
            <p>{disclaimer}</p>
          </div>
        )}
      </div>

      {/* Main Tool Workspace */}
      <div>{children}</div>

      {/* SEO FAQ Section */}
      {currentTool && faqs.length > 0 && (
        <section
          aria-labelledby="tool-faq-heading"
          className="no-print liquid-glass-card mt-10 rounded-3xl p-5 sm:p-7"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
              <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h2
                id="tool-faq-heading"
                className="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed"
              >
                คำถามที่พบบ่อยเกี่ยวกับ{currentTool.shortName}
              </h2>
              <p className="text-xs text-slate-500">
                ข้อมูลการใช้งาน ความปลอดภัย และคำแนะนำเพิ่มเติม
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E2E8F0]">
            {faqs.map((faq, index) => (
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
        </section>
      )}

      {/* Related Tools Internal Linking Section */}
      {currentTool && relatedTools.length > 0 && (
        <section
          aria-labelledby="related-tools-heading"
          className="no-print liquid-glass-card mt-8 rounded-3xl p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
                <Sparkles className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h2
                  id="related-tools-heading"
                  className="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed"
                >
                  เครื่องมือที่เกี่ยวข้อง
                </h2>
                <p className="text-xs text-slate-500">
                  เครื่องมือฟรีในหมวดเดียวกันและใช้งานร่วมกันได้ทันที
                </p>
              </div>
            </div>

            <Link
              href="/tools"
              prefetch={false}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors tabular-nums"
            >
              ดูทั้งหมด ({TOOLS.length})
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.href}
                prefetch={false}
                className="group flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white/80 p-4 hover:border-[#99F6E4] hover:bg-[#F0FDFA]/70 hover:-translate-y-0.5 transition-all"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#99F6E4] bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1]/70 text-[#0F766E] group-hover:from-[#0F766E] group-hover:to-[#115E59] group-hover:text-white transition-all">
                  <ToolIcon name={tool.iconName} className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-[#1E293B] group-hover:text-[#0F766E] transition-colors leading-relaxed">
                    {tool.shortName}
                  </span>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {tool.tagline}
                  </p>
                  <span className="mt-1.5 inline-block text-[11px] font-semibold text-[#0F766E]">
                    {getCategoryLabel(tool.category)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

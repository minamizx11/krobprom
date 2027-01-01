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
} from "lucide-react";
import { usePrivacyModal } from "@/components/PrivacyModal";
import { ToolIcon } from "@/components/ToolIcon";
import { TOOLS } from "@/data/tools";
import { recordRecentTool } from "@/lib/toolPreferences";
import {
  buildToolJsonLd,
  getCategoryLabel,
  getRelatedTools,
  getToolByPathname,
  getToolFaqs,
} from "@/lib/toolSeo";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krobprom.pages.dev";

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
  const pathname = usePathname();

  const currentTool = useMemo(() => getToolByPathname(pathname), [pathname]);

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

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      {jsonLdString && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString }}
        />
      )}

      {/* Breadcrumb */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          กลับหน้าหลัก
        </Link>

        {clientSideNote && (
          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            ประมวลผลในเครื่องคุณ 100% (Zero Upload)
          </button>
        )}
      </div>

      {/* Header */}
      <div className="no-print mb-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-xs">
        <span className="inline-block rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-3 py-0.5 text-xs font-semibold text-[#0F766E]">
          {categoryLabel}
        </span>
        <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          {description}
        </p>

        {disclaimer && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-3 text-xs leading-relaxed text-amber-950">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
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
          className="no-print mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-xs"
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
              <HelpCircle className="h-4 w-4" />
            </span>
            <div>
              <h2
                id="tool-faq-heading"
                className="text-base sm:text-lg font-bold text-[#1E293B]"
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
        </section>
      )}

      {/* Related Tools Internal Linking Section */}
      {currentTool && relatedTools.length > 0 && (
        <section
          aria-labelledby="related-tools-heading"
          className="no-print mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-7 shadow-xs"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0FDFA] border border-[#99F6E4] text-[#0F766E]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <h2
                  id="related-tools-heading"
                  className="text-base sm:text-lg font-bold text-[#1E293B]"
                >
                  เครื่องมือที่เกี่ยวข้อง
                </h2>
                <p className="text-xs text-slate-500">
                  เครื่องมือฟรีในหมวดเดียวกันและใช้งานร่วมกันได้ทันที
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors"
            >
              ดูทั้งหมด ({TOOLS.length})
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.id}
                href={tool.href}
                className="group flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 hover:border-[#99F6E4] hover:bg-[#F0FDFA]/60 transition-all"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]">
                  <ToolIcon name={tool.iconName} className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-[#1E293B] group-hover:text-[#0F766E] transition-colors">
                      {tool.shortName}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {tool.tagline}
                  </p>
                  <span className="mt-1.5 inline-block text-[11px] font-medium text-[#0F766E]">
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

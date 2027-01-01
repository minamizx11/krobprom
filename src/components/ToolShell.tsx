"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, AlertTriangle } from "lucide-react";
import { usePrivacyModal } from "@/components/PrivacyModal";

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

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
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
    </div>
  );
}

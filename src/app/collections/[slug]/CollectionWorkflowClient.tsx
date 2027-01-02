"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import type { ToolItem } from "@/data/tools";
import type { CollectionStep } from "@/data/collections";
import { ToolIcon } from "@/components/ToolIcon";
import { useToolPreferences } from "@/lib/toolPreferences";
import { useToast } from "@/components/Toast";

export interface ResolvedCollectionStep extends CollectionStep {
  tool: ToolItem;
}

const PROGRESS_EVENT = "krobprom-collection-progress";
const EMPTY_JSON = "[]";

function subscribeProgress(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(PROGRESS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(PROGRESS_EVENT, callback);
  };
}

function readProgress(storageKey: string): string {
  if (typeof window === "undefined") return EMPTY_JSON;
  try {
    return window.localStorage.getItem(storageKey) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function writeProgress(storageKey: string, slugs: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(slugs));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Ignore storage quota/private mode errors
  }
}

export function CollectionWorkflowClient({
  collectionSlug,
  steps,
}: {
  collectionSlug: string;
  steps: ResolvedCollectionStep[];
}) {
  const { showToast } = useToast();
  const { trackRecent } = useToolPreferences();
  const storageKey = `krobprom_col_progress_v1_${collectionSlug}`;

  const rawCompleted = useSyncExternalStore(
    subscribeProgress,
    () => readProgress(storageKey),
    () => EMPTY_JSON
  );

  const completedSet = useMemo(() => {
    try {
      const parsed = JSON.parse(rawCompleted);
      if (!Array.isArray(parsed)) return new Set<string>();
      return new Set<string>(
        parsed.filter((s): s is string => typeof s === "string")
      );
    } catch {
      return new Set<string>();
    }
  }, [rawCompleted]);

  const completedCount = steps.filter((s) => completedSet.has(s.slug)).length;
  const pct =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  const toggleStep = (slug: string) => {
    const next = new Set(completedSet);
    if (next.has(slug)) {
      next.delete(slug);
    } else {
      next.add(slug);
    }
    writeProgress(storageKey, [...next]);
  };

  const resetProgress = () => {
    writeProgress(storageKey, []);
    showToast("รีเซ็ตความคืบหน้าของชุดเครื่องมือนี้แล้ว", "info");
  };

  return (
    <div className="space-y-6">
      {/* Progress Card */}
      <div className="liquid-glass-card rounded-3xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-600">
              ความคืบหน้าของคุณ (บันทึกอัตโนมัติในเครื่อง)
            </p>
            <p className="text-lg sm:text-xl font-extrabold text-[#1E293B] tabular-nums">
              เสร็จแล้ว {completedCount} / {steps.length} ขั้นตอน ({pct}%)
            </p>
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              รีเซ็ตความคืบหน้า
            </button>
          )}
        </div>

        <div
          className="h-3 w-full overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="ความคืบหน้าชุดเครื่องมือ"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Stepper List */}
      <ol className="space-y-4">
        {steps.map((step, index) => {
          const done = completedSet.has(step.slug);
          return (
            <li
              key={step.slug}
              className={`liquid-glass-card rounded-3xl p-5 sm:p-6 transition-all ${
                done ? "border-[#99F6E4] bg-[#F0FDFA]/50" : ""
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.slug)}
                    aria-pressed={done}
                    aria-label={
                      done
                        ? `ยกเลิกสถานะเสร็จสิ้นขั้นตอนที่ ${index + 1}`
                        : `ทำเครื่องหมายเสร็จสิ้นขั้นตอนที่ ${index + 1}`
                    }
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 text-sm font-extrabold transition-all cursor-pointer tabular-nums ${
                      done
                        ? "border-[#0F766E] bg-[#0F766E] text-white"
                        : "border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#0F766E]"
                    }`}
                  >
                    {done ? (
                      <Check className="h-5 w-5" strokeWidth={2.5} />
                    ) : (
                      index + 1
                    )}
                  </button>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                        Step {index + 1}
                      </span>
                      {done && (
                        <span className="rounded-md bg-[#0F766E] px-2 py-0.5 text-[10px] font-bold text-white">
                          เสร็จแล้ว
                        </span>
                      )}
                    </div>
                    <h2
                      className={`text-base sm:text-lg font-bold leading-snug ${
                        done
                          ? "text-slate-500 line-through"
                          : "text-[#1E293B]"
                      }`}
                    >
                      {step.stepTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.stepHint}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        <ToolIcon
                          name={step.tool.iconName}
                          className="h-3.5 w-3.5 text-[#0F766E]"
                        />
                        {step.tool.shortName}
                      </span>
                      {step.tool.highlights[0] && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#F0FDFA] border border-[#99F6E4]/60 px-2 py-1 text-[11px] font-medium text-[#0F766E]">
                          <Sparkles className="h-3 w-3" strokeWidth={1.75} />
                          {step.tool.highlights[0]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-13 sm:pl-0">
                  <Link
                    href={step.tool.href}
                    prefetch={false}
                    onClick={() => trackRecent(step.tool.slug)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#115E59] transition-colors"
                  >
                    <span>เปิดเครื่องมือ</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

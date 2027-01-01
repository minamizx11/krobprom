"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  RotateCcw,
  Clock,
  Banknote,
  Info,
  AlertTriangle,
  FileCheck2,
} from "lucide-react";
import { ERRAND_CHECKLISTS, type ErrandChecklist } from "@/data/checklists";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";

const STORAGE_KEY = "krobprom_smart_checklist_v1";
const STORAGE_EVENT = "krobprom-checklist-change";
const EMPTY_JSON = "{}";

type CheckedMap = Record<string, boolean>;

function subscribeChecklist(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(STORAGE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORAGE_EVENT, handler);
  };
}

function getChecklistSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_JSON;
  } catch {
    return EMPTY_JSON;
  }
}

function getChecklistServerSnapshot(): string {
  return EMPTY_JSON;
}

function writeChecklistStorage(next: CheckedMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage errors (private browsing / quota)
  }
}

export function ChecklistClient() {
  const { showToast } = useToast();
  const [selectedId, setSelectedId] = useState<ErrandChecklist["id"]>("passport");
  const [isProxy, setIsProxy] = useState<boolean>(false);
  const [isUnder20, setIsUnder20] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const rawStorage = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getChecklistServerSnapshot
  );

  const checkedMap = useMemo<CheckedMap>(() => {
    try {
      const parsed = JSON.parse(rawStorage) as CheckedMap;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }, [rawStorage]);

  const currentErrand = useMemo(
    () =>
      ERRAND_CHECKLISTS.find((e) => e.id === selectedId) ?? ERRAND_CHECKLISTS[0],
    [selectedId]
  );

  const visibleItems = useMemo(() => {
    return currentErrand.items.filter((item) => {
      if (item.condition === "proxy") return isProxy && currentErrand.supportsProxy;
      if (item.condition === "under20") return isUnder20 && currentErrand.supportsUnder20;
      return true;
    });
  }, [currentErrand, isProxy, isUnder20]);

  const completedCount = visibleItems.filter((item) => checkedMap[item.id]).length;
  const totalCount = visibleItems.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const toggleItem = (id: string) => {
    writeChecklistStorage({
      ...checkedMap,
      [id]: !checkedMap[id],
    });
  };

  const handleResetCurrent = () => {
    const next = { ...checkedMap };
    currentErrand.items.forEach((item) => {
      delete next[item.id];
    });
    writeChecklistStorage(next);
    setConfirmReset(false);
    showToast(`ล้างสถานะเช็กลิสต์ "${currentErrand.title}" แล้ว`, "info");
  };

  return (
    <ToolShell
      categoryLabel="เอกสาร & ราชการ"
      title="Smart Checklist ติดต่อราชการ"
      description="เลือกธุระที่กำลังจะไปติดต่อและระบุเงื่อนไขเพิ่มเติม ระบบจะคัดเอกสารที่ต้องใช้ให้ครบพร้อม บันทึกสถานะไว้ในเครื่องคุณอัตโนมัติ"
      disclaimer="ค่าธรรมเนียมและเอกสารอาจเปลี่ยนแปลงตามประกาศของแต่ละสำนักงาน แนะนำตรวจสอบผ่านลิงก์หน่วยงานทางการด้านล่างก่อนออกเดินทาง"
    >
      <div className="space-y-6">
        {/* Step 1: Select Errand */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ERRAND_CHECKLISTS.map((errand) => {
            const active = errand.id === selectedId;
            return (
              <button
                key={errand.id}
                type="button"
                onClick={() => {
                  setSelectedId(errand.id);
                  setConfirmReset(false);
                }}
                className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                  active
                    ? "border-[#0F766E] bg-[#F0FDFA] ring-2 ring-[#99F6E4]"
                    : "border-[#E2E8F0] bg-white hover:border-[#99F6E4]"
                }`}
              >
                <p
                  className={`text-sm font-bold ${
                    active ? "text-[#0F766E]" : "text-[#1E293B]"
                  }`}
                >
                  {errand.title}
                </p>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                  {errand.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Conditions + Checklist */}
          <div className="lg:col-span-8 space-y-5">
            {/* Conditions Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
              <h2 className="text-sm font-bold text-[#1E293B] mb-3">
                เงื่อนไขเพิ่มเติม (ปรับรายการเอกสารอัตโนมัติ)
              </h2>
              <div className="flex flex-wrap gap-3">
                <label className="inline-flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#1E293B] cursor-pointer hover:border-[#99F6E4]">
                  <input
                    type="checkbox"
                    checked={isProxy}
                    onChange={(e) => setIsProxy(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0F766E]"
                  />
                  <span>มอบอำนาจให้ผู้อื่นไปแทน</span>
                </label>

                <label className="inline-flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#1E293B] cursor-pointer hover:border-[#99F6E4]">
                  <input
                    type="checkbox"
                    checked={isUnder20}
                    onChange={(e) => setIsUnder20(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#0F766E]"
                  />
                  <span>ผู้ยื่นคำขออายุต่ำกว่า 20 ปี</span>
                </label>
              </div>

              {isProxy && !currentErrand.supportsProxy && currentErrand.proxyNote && (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs text-amber-950">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[#D97706] mt-0.5" />
                  <p>{currentErrand.proxyNote}</p>
                </div>
              )}

              {isProxy && currentErrand.supportsProxy && currentErrand.proxyNote && (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3 text-xs text-[#115E59]">
                  <Info className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
                  <p>{currentErrand.proxyNote}</p>
                </div>
              )}

              {isUnder20 && currentErrand.under20Note && (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3 text-xs text-[#115E59]">
                  <Info className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
                  <p>{currentErrand.under20Note}</p>
                </div>
              )}
            </div>

            {/* Checklist & Progress Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#1E293B]">
                    {currentErrand.title}
                  </h2>
                  <p className="text-xs text-slate-500">
                    เตรียมครบแล้ว {completedCount} จาก {totalCount} รายการ
                  </p>
                </div>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    disabled={completedCount === 0}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    รีเซ็ตเช็กลิสต์
                  </button>
                ) : (
                  <div className="flex items-center gap-2 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5">
                    <span className="text-xs font-medium text-amber-950">
                      ล้างทั้งหมด?
                    </span>
                    <button
                      type="button"
                      onClick={handleResetCurrent}
                      className="rounded-lg bg-[#D97706] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#B45309] cursor-pointer"
                    >
                      ยืนยัน
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg px-2 py-1 text-xs font-medium text-slate-600 hover:bg-white cursor-pointer"
                    >
                      ยกเลิก
                    </button>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="text-slate-600">ความพร้อมเอกสาร</span>
                  <span className="text-[#0F766E]">{progressPct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Items */}
              <ul className="mt-5 space-y-2.5">
                {visibleItems.map((item) => {
                  const checked = Boolean(checkedMap[item.id]);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                          checked
                            ? "border-[#99F6E4] bg-[#F0FDFA]"
                            : "border-[#E2E8F0] bg-white hover:border-slate-300"
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-slate-300 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-semibold ${
                                checked
                                  ? "line-through text-[#0F766E]/80"
                                  : "text-[#1E293B]"
                              }`}
                            >
                              {item.label}
                            </span>
                            {item.required ? (
                              <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                                จำเป็น
                              </span>
                            ) : (
                              <span className="rounded-md bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                                ถ้ามี
                              </span>
                            )}
                            {item.condition === "proxy" && (
                              <span className="rounded-md bg-[#FFFBEB] border border-[#FDE68A] px-1.5 py-0.5 text-[10px] font-semibold text-[#B45309]">
                                เงื่อนไขมอบอำนาจ
                              </span>
                            )}
                            {item.condition === "under20" && (
                              <span className="rounded-md bg-[#F0FDFA] border border-[#99F6E4] px-1.5 py-0.5 text-[10px] font-semibold text-[#0F766E]">
                                อายุต่ำกว่า 20 ปี
                              </span>
                            )}
                          </div>
                          {item.detail && (
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                              {item.detail}
                            </p>
                          )}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right: Summary, Tips, Official Links */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-[#1E293B]">
                ข้อมูลเบื้องต้นของธุระนี้
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Banknote className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-700">ค่าธรรมเนียมโดยประมาณ</p>
                    <p className="mt-0.5 text-slate-600">{currentErrand.estimatedFee}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#0F766E] mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-700">ระยะเวลาดำเนินการ</p>
                    <p className="mt-0.5 text-slate-600">{currentErrand.estimatedTime}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4">
                <h4 className="text-xs font-bold text-slate-700 mb-2">
                  ข้อควรรู้ก่อนไปติดต่อ
                </h4>
                <ul className="space-y-2 text-xs text-slate-600 list-disc pl-4">
                  {currentErrand.tips.map((tip) => (
                    <li key={tip} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Official Links */}
            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#115E59]">
                ลิงก์เว็บไซต์หน่วยงานทางการ
              </h3>
              <div className="space-y-2">
                {currentErrand.officialLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#99F6E4] bg-white p-3 text-xs hover:border-[#0F766E] transition-colors"
                  >
                    <div>
                      <p className="font-bold text-[#0F766E]">{link.label}</p>
                      <p className="text-slate-500 mt-0.5">{link.agency}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  </a>
                ))}
              </div>
            </div>

            {/* Cross-link to Watermark tool */}
            <Link
              href="/tools/watermark"
              className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 hover:border-[#99F6E4] transition-colors"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
                <FileCheck2 className="h-5 w-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#1E293B]">
                  ต้องใช้สำเนาบัตรประชาชนด้วยใช่ไหม?
                </p>
                <p className="text-slate-500 mt-0.5">
                  เปิดเครื่องมือ &ldquo;พร้อมยื่น&rdquo; เพื่อขีดคร่อมสำเนาบัตรอย่างปลอดภัย
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

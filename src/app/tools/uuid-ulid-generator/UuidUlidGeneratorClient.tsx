"use client";

import React, { useState } from "react";
import { Copy, RefreshCw } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { generateUlid, generateUuidV4 } from "@/lib/studentWave15Calc";

function buildBatch(kind: "uuid" | "ulid", count: number, uppercase: boolean, noHyphens: boolean): string[] {
  const safeCount = Math.min(50, Math.max(1, count));
  const list: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    let id = kind === "uuid" ? generateUuidV4() : generateUlid();
    if (kind === "uuid" && noHyphens) id = id.replace(/-/g, "");
    if (uppercase) id = id.toUpperCase();
    list.push(id);
  }
  return list;
}

export function UuidUlidGeneratorClient() {
  const { showToast } = useToast();
  const [kind, setKind] = useState<"uuid" | "ulid">("uuid");
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [items, setItems] = useState<string[]>(() => buildBatch("uuid", 5, false, false));

  const regenerate = (
    nextKind = kind,
    nextCount = count,
    nextUpper = uppercase,
    nextNoHyphens = noHyphens
  ) => {
    setItems(buildBatch(nextKind, nextCount, nextUpper, nextNoHyphens));
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(items.join("\n"));
      showToast(`คัดลอก ${items.length} รหัสแล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างรหัส UUID v4 & ULID จำนวนมาก"
      description="สุ่มสร้างรหัสประจำตัวแบบไม่ซ้ำ (UUID v4 หรือ ULID ที่เรียงตามเวลาได้) ทีละ 1–50 รหัสสำหรับฐานข้อมูลและ API"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ประเภท ID</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setKind("uuid");
                    regenerate("uuid", count, uppercase, noHyphens);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${kind === "uuid" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
                >
                  UUID v4
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setKind("ulid");
                    regenerate("ulid", count, uppercase, noHyphens);
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${kind === "ulid" ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
                >
                  ULID (Sortable)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                จำนวน (1–50)
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={count}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setCount(v);
                  regenerate(kind, v, uppercase, noHyphens);
                }}
                className="w-24 rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#1E293B]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer pb-2">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => {
                  setUppercase(e.target.checked);
                  regenerate(kind, count, e.target.checked, noHyphens);
                }}
                className="h-4 w-4 accent-[#0F766E]"
              />
              ตัวพิมพ์ใหญ่ (UPPERCASE)
            </label>

            {kind === "uuid" && (
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer pb-2">
                <input
                  type="checkbox"
                  checked={noHyphens}
                  onChange={(e) => {
                    setNoHyphens(e.target.checked);
                    regenerate(kind, count, uppercase, e.target.checked);
                  }}
                  className="h-4 w-4 accent-[#0F766E]"
                />
                ตัดขีดกลาง (-)
              </label>
            )}

            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={() => regenerate()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                สุ่มใหม่
              </button>
              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกทั้งหมด
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
          <pre className="overflow-auto rounded-xl bg-[#0F172A] p-4 font-mono text-sm leading-7 text-slate-100">
            {items.join("\n")}
          </pre>
        </div>
      </div>
    </ToolShell>
  );
}

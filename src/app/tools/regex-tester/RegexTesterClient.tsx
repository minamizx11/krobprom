"use client";

import React, { useMemo, useState } from "react";
import { ToolShell } from "@/components/ToolShell";
import { runRegexTest } from "@/lib/studentWave15Calc";

const PRESETS = [
  { label: "อีเมล", pattern: "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})", flags: "g" },
  { label: "เบอร์มือถือไทย", pattern: "0[689]\\d{1}-?\\d{3}-?\\d{4}", flags: "g" },
  { label: "วันที่ YYYY-MM-DD", pattern: "(\\d{4})-(\\d{2})-(\\d{2})", flags: "g" },
  { label: "รหัสสี HEX", pattern: "#(?:[0-9a-fA-F]{3}){1,2}\\b", flags: "gi" },
];

export function RegexTesterClient() {
  const [pattern, setPattern] = useState("([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})");
  const [flags, setFlags] = useState("g");
  const [testText, setTestText] = useState(
    "ติดต่อทีมงานได้ที่ hello@krobprom.th หรือ student.dev@uni.ac.th โทร 081-234-5678 วันที่ 2027-01-15 สีหลัก #0F766E"
  );

  const res = useMemo(() => runRegexTest(pattern, flags, testText), [pattern, flags, testText]);

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ทดสอบ Regular Expression (Regex Tester)"
      description="ทดสอบแพตเทิร์น Regex แบบเรียลไทม์ พร้อมรองรับ Flag (g, i, m) และแสดงตำแหน่ง Index กับ Capture Groups"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="sm:col-span-9">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Regex Pattern
              </label>
              <input
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 font-mono text-sm text-[#1E293B]"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Flags (g, i, m)
              </label>
              <input
                type="text"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 font-mono text-sm font-bold text-[#0F766E]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setPattern(p.pattern);
                  setFlags(p.flags);
                }}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                พรีเซ็ต: {p.label}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              ข้อความทดสอบ (Test String)
            </label>
            <textarea
              rows={5}
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-sm text-[#1E293B]"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#0F766E]">ผลการจับคู่ (Matches)</span>
            <span className="rounded-full bg-[#0F766E] px-3 py-0.5 text-xs font-bold text-white">
              {res.valid ? `พบ ${res.matches.length} รายการ` : "Pattern Error"}
            </span>
          </div>

          {!res.valid ? (
            <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-sm text-[#B45309]">
              {res.error}
            </div>
          ) : res.matches.length === 0 ? (
            <div className="text-sm text-slate-600">ยังไม่พบข้อความที่ตรงกับแพตเทิร์นนี้</div>
          ) : (
            <div className="space-y-2">
              {res.matches.map((m, idx) => (
                <div
                  key={`${m.index}-${idx}`}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-3 text-sm space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <code className="rounded bg-[#F0FDFA] px-2 py-0.5 font-mono text-xs font-bold text-[#0F766E]">
                      {m.match}
                    </code>
                    <span className="text-xs text-slate-500">Index: {m.index}</span>
                  </div>
                  {m.groups.length > 0 && (
                    <div className="text-xs text-slate-600">
                      Groups:{" "}
                      {m.groups.map((g, gi) => (
                        <code
                          key={gi}
                          className="mr-1.5 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px]"
                        >
                          ${gi + 1}={g}
                        </code>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ToolShell>
  );
}

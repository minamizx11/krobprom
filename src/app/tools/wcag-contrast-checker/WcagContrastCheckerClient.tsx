"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateWcagContrast } from "@/lib/studentWave15Calc";

export function WcagContrastCheckerClient() {
  const [fg, setFg] = useState("#0F766E");
  const [bg, setBg] = useState("#FFFFFF");

  const res = useMemo(() => calculateWcagContrast(fg, bg), [fg, bg]);

  const swap = () => {
    setFg(bg);
    setBg(fg);
  };

  const badge = (pass: boolean) =>
    pass
      ? "bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]"
      : "bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]";

  return (
    <ToolShell
      categoryLabel="รูป & ไฟล์"
      title="ตรวจความคมชัดคู่สี WCAG Contrast Checker"
      description="คำนวณอัตราส่วน Contrast Ratio ตามมาตรฐาน WCAG 2.1 สำหรับงานออกแบบ UI/UX พร้อมพรีวิวข้อความจริงทันที"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">สีตัวอักษร (FG)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={/^#[0-9a-fA-F]{6}$/.test(fg) ? fg : "#0F766E"}
                  onChange={(e) => setFg(e.target.value.toUpperCase())}
                  className="h-10 w-10 rounded-lg border border-[#CBD5E1] cursor-pointer"
                />
                <input
                  type="text"
                  value={fg}
                  onChange={(e) => setFg(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-2.5 py-2 font-mono text-sm font-bold text-[#1E293B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">สีพื้นหลัง (BG)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={/^#[0-9a-fA-F]{6}$/.test(bg) ? bg : "#FFFFFF"}
                  onChange={(e) => setBg(e.target.value.toUpperCase())}
                  className="h-10 w-10 rounded-lg border border-[#CBD5E1] cursor-pointer"
                />
                <input
                  type="text"
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-2.5 py-2 font-mono text-sm font-bold text-[#1E293B]"
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={swap}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            สลับสีตัวอักษรกับพื้นหลัง
          </button>

          <div
            className="rounded-2xl border border-[#E2E8F0] p-6 space-y-2 transition-colors"
            style={{ backgroundColor: res.valid ? bg : "#FFFFFF", color: res.valid ? fg : "#1E293B" }}
          >
            <div className="text-2xl font-extrabold">ตัวอย่างหัวข้อใหญ่ (Large Text)</div>
            <p className="text-sm leading-relaxed">
              ตัวอย่างข้อความขนาดปกติ (Normal Text 14–16px) สำหรับตรวจความอ่านง่ายบนหน้าเว็บและแอปมือถือ
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
            <div className="text-xs font-bold uppercase text-[#0F766E]">WCAG Contrast Ratio</div>
            <div className="mt-1 text-4xl font-extrabold text-[#1E293B]">
              {res.valid ? `${res.ratio} : 1` : "รหัสสี HEX ไม่ถูกต้อง"}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "AA ตัวอักษรปกติ (≥ 4.5:1)", pass: res.aaNormal },
              { label: "AAA ตัวอักษรปกติ (≥ 7.0:1)", pass: res.aaaNormal },
              { label: "AA ตัวอักษรใหญ่ (≥ 3.0:1)", pass: res.aaLarge },
              { label: "AAA ตัวอักษรใหญ่ (≥ 4.5:1)", pass: res.aaaLarge },
            ].map((row) => (
              <div key={row.label} className={`rounded-xl border p-4 ${badge(row.pass)}`}>
                <div className="text-xs font-semibold">{row.label}</div>
                <div className="mt-1 text-lg font-extrabold">{row.pass ? "ผ่าน (PASS)" : "ไม่ผ่าน (FAIL)"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

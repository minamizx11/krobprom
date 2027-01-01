"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { explainCronExpression } from "@/lib/studentWave15Calc";

const PRESETS = [
  { label: "ทุก 5 นาที", expr: "*/5 * * * *" },
  { label: "ทุกชั่วโมง", expr: "0 * * * *" },
  { label: "ทุกวัน 09:00 น.", expr: "0 9 * * *" },
  { label: "จ.-ศ. 09:30 น.", expr: "30 9 * * 1-5" },
  { label: "ทุกวันอาทิตย์ เที่ยงคืน", expr: "0 0 * * 0" },
  { label: "วันที่ 1 ทุกเดือน 08:00", expr: "0 8 1 * *" },
];

export function CronExplainerClient() {
  const { showToast } = useToast();
  const [expr, setExpr] = useState("30 9 * * 1-5");

  const res = useMemo(() => explainCronExpression(expr), [expr]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(expr.trim());
      showToast("คัดลอก Cron Expression แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แปลความหมาย & สร้าง Cron Expression"
      description="ใส่สูตร Cron มาตรฐาน 5 ช่องเพื่อแปลเป็นภาษาไทยทันที พร้อมพรีเซ็ตสำหรับ Linux Crontab และ GitHub Actions"
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-[220px]">
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Cron Expression (นาที ชั่วโมง วันที่ เดือน วันในสัปดาห์)
              </label>
              <input
                type="text"
                value={expr}
                onChange={(e) => setExpr(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 font-mono text-xl font-bold tracking-widest text-[#1E293B]"
              />
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              คัดลอก
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.expr}
                type="button"
                onClick={() => setExpr(p.expr)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:text-[#0F766E] cursor-pointer"
              >
                {p.label} ({p.expr})
              </button>
            ))}
          </div>
        </div>

        {!res.valid ? (
          <div className="rounded-2xl border border-[#FDE68A] bg-[#FFFBEB] p-5 text-sm text-[#B45309]">
            {res.error}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6">
              <div className="text-xs font-bold uppercase text-[#0F766E]">ความหมายภาษาไทย</div>
              <div className="mt-1 text-2xl font-extrabold text-[#1E293B]">{res.summary}</div>
            </div>

            <div className="grid gap-3 sm:grid-cols-5">
              {res.fields.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-center space-y-1"
                >
                  <div className="text-[11px] font-semibold text-slate-500">{f.label}</div>
                  <div className="font-mono text-lg font-extrabold text-[#0F766E]">{f.raw}</div>
                  <div className="text-xs text-slate-700">{f.meaning}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

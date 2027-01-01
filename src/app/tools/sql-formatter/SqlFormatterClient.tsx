"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { formatSqlQuery } from "@/lib/studentWave15Calc";

const SAMPLE_SQL =
  "select u.id, u.full_name, count(o.id) as total_orders from users u left join orders o on u.id = o.user_id where u.active = 1 and o.status = 'paid' group by u.id, u.full_name order by total_orders desc limit 20";

export function SqlFormatterClient() {
  const { showToast } = useToast();
  const [sql, setSql] = useState(SAMPLE_SQL);
  const formatted = useMemo(() => formatSqlQuery(sql), [sql]);

  const handleCopy = async () => {
    if (!formatted) return;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast("คัดลอกคำสั่ง SQL ที่จัดรูปแบบแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จัดรูปแบบคำสั่ง SQL (SQL Formatter)"
      description="วางคำสั่ง SQL ที่ยาวติดกันเพื่อจัดขึ้นบรรทัดใหม่ตาม Clause หลักและแปลง Keyword เป็นตัวพิมพ์ใหญ่ให้อ่านง่าย"
    >
      <div className="space-y-4">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!formatted}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59] disabled:opacity-40 cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            คัดลอก SQL ที่จัดแล้ว
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-600">SQL ต้นฉบับ</label>
            <textarea
              rows={12}
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              spellCheck={false}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs text-[#1E293B]"
            />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-[#0F766E]">SQL ที่จัดรูปแบบแล้ว</label>
            <pre className="h-[276px] overflow-auto rounded-xl bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
              {formatted || "-- วางคำสั่ง SQL ทางฝั่งซ้าย --"}
            </pre>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

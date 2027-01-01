"use client";

import React, { useMemo, useState } from "react";
import { Copy, Minimize2, Sparkles } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { formatJsonText } from "@/lib/studentWave15Calc";

const SAMPLE_JSON = `{"app":"KrobProm","wave":15,"clientOnly":true,"tools":["JSON","Regex","JWT"],"meta":{"pdpaSafe":true,"price":0}}`;

export function JsonFormatterClient() {
  const { showToast } = useToast();
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState<number>(2);

  const res = useMemo(() => formatJsonText(input, indent), [input, indent]);

  const handleCopy = async () => {
    if (!res.valid || !res.output) return;
    try {
      await navigator.clipboard.writeText(res.output);
      showToast("คัดลอกผลลัพธ์ JSON แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้ กรุณาเลือกข้อความเอง", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="จัดรูปแบบ & ตรวจความถูกต้อง JSON (JSON Formatter)"
      description="วางโค้ด JSON เพื่อจัดย่อหน้า 2/4 ช่อง ตรวจจับ Syntax Error หรือบีบอัด Minify เป็นบรรทัดเดียว 100% ในเบราว์เซอร์"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setIndent(2)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${indent === 2 ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              จัดย่อหน้า 2 ช่อง
            </button>
            <button
              type="button"
              onClick={() => setIndent(4)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${indent === 4 ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
            >
              จัดย่อหน้า 4 ช่อง
            </button>
            <button
              type="button"
              onClick={() => setIndent(0)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${indent === 0 ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
            >
              <Minimize2 className="h-3.5 w-3.5" />
              Minify (บรรทัดเดียว)
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!res.valid}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] disabled:opacity-40 cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            คัดลอกผลลัพธ์
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-600">JSON ต้นฉบับ</label>
            <textarea
              rows={14}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              placeholder='{"key": "value"}'
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs text-[#1E293B]"
            />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F766E]">ผลลัพธ์ที่จัดรูปแบบแล้ว</span>
              {res.valid ? (
                <span className="rounded-full bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-0.5 text-[11px] font-bold text-[#0F766E]">
                  Valid • {res.topLevelType} • {res.bytes.toLocaleString()} bytes
                </span>
              ) : (
                <span className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">
                  Invalid JSON
                </span>
              )}
            </div>
            {res.valid ? (
              <pre className="h-[322px] overflow-auto rounded-xl border border-[#E2E8F0] bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
                {res.output}
              </pre>
            ) : (
              <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-sm text-[#B45309]">
                <strong>ตรวจพบข้อผิดพลาด:</strong> {res.error}
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

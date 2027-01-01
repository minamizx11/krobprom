"use client";

import React, { useMemo, useState } from "react";
import { Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { decodeBase64Utf8, encodeBase64Utf8 } from "@/lib/studentWave15Calc";

type Mode = "b64-enc" | "b64-dec" | "url-enc" | "url-dec";

export function Base64UrlEncoderClient() {
  const { showToast } = useToast();
  const [mode, setMode] = useState<Mode>("b64-enc");
  const [input, setInput] = useState("ครบพร้อม KrobProm 2027 — ภาษาไทย UTF-8");

  const result = useMemo(() => {
    if (!input) return { ok: true, value: "" };
    if (mode === "b64-enc") {
      return { ok: true, value: encodeBase64Utf8(input) };
    }
    if (mode === "b64-dec") {
      return decodeBase64Utf8(input);
    }
    if (mode === "url-enc") {
      return { ok: true, value: encodeURIComponent(input) };
    }
    try {
      return { ok: true, value: decodeURIComponent(input) };
    } catch {
      return { ok: false, value: "", error: "ข้อความ URL-Encoded ไม่ถูกต้อง" };
    }
  }, [mode, input]);

  const handleCopy = async () => {
    if (!result.ok || !result.value) return;
    try {
      await navigator.clipboard.writeText(result.value);
      showToast("คัดลอกผลลัพธ์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เข้ารหัส & ถอดรหัส Base64 / URL (รองรับภาษาไทย UTF-8)"
      description="แปลงข้อความภาษาไทยและอังกฤษเป็น Base64 หรือ URL-Encoded และถอดรหัสกลับอย่างแม่นยำ 100% ในเบราว์เซอร์"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["b64-enc", "Base64 Encode"],
                ["b64-dec", "Base64 Decode"],
                ["url-enc", "URL Encode"],
                ["url-dec", "URL Decode"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${mode === id ? "bg-[#0F766E] text-white" : "border border-[#E2E8F0] bg-white text-slate-700"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            disabled={!result.ok || !result.value}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] disabled:opacity-40 cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            คัดลอกผลลัพธ์
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-600">ข้อความต้นฉบับ (Input)</label>
            <textarea
              rows={9}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-sm text-[#1E293B]"
            />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-[#0F766E]">ผลลัพธ์ (Output)</label>
            {result.ok ? (
              <textarea
                rows={9}
                readOnly
                value={result.value}
                className="w-full rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3 font-mono text-sm text-[#1E293B]"
              />
            ) : (
              <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 text-sm text-[#B45309]">
                {result.error}
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { KeyRound, Copy, RefreshCw, ShieldCheck } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import {
  evaluatePasswordStrength,
  generateSecurePassword,
  type PasswordOptions,
} from "@/lib/passwordUtils";

export function PasswordStudioClient() {
  const { showToast } = useToast();

  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeSimilar: true,
  });
  const [password, setPassword] = useState<string>("");

  const regenerate = useCallback((opts: PasswordOptions) => {
    setPassword(generateSecurePassword(opts));
  }, []);

  // Generate first password on client mount to prevent hydration mismatch
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      setPassword(generateSecurePassword(options));
    });
    return () => window.cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const strength = useMemo(
    () => evaluatePasswordStrength(password),
    [password]
  );

  const updateOption = <K extends keyof PasswordOptions>(
    key: K,
    value: PasswordOptions[K]
  ) => {
    const next = { ...options, [key]: value };
    setOptions(next);
    regenerate(next);
  };

  const handleCopy = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      showToast("คัดลอกรหัสผ่านลงคลิปบอร์ดแล้ว!", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const barColor =
    strength.level === "แข็งแรงมาก"
      ? "bg-[#0F766E]"
      : strength.level === "ดี"
        ? "bg-teal-500"
        : strength.level === "พอใช้"
          ? "bg-[#D97706]"
          : "bg-red-500";

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างรหัสผ่านปลอดภัย (Password Studio)"
      description="สุ่มรหัสผ่านด้วย Web Crypto API (Rejection Sampling ไม่มี Modulo Bias) พร้อมคำนวณค่า Entropy (bits) รหัสผ่านทั้งหมดถูกสร้างในเครื่องคุณ 100% ไม่ส่งออกนอกเบราว์เซอร์"
    >
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Password Display */}
        <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[#0F766E]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              สร้างด้วย Web Crypto API ในเครื่อง 100%
            </span>
            <span>{strength.entropyBits} bits Entropy</span>
          </div>

          <div className="rounded-xl border border-[#99F6E4] bg-white p-4 font-mono text-lg sm:text-xl font-bold text-[#1E293B] break-all text-center min-h-[3.75rem] flex items-center justify-center">
            {password || "กำลังสุ่มรหัสผ่าน..."}
          </div>

          {/* Entropy Strength Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-600">ระดับความปลอดภัย</span>
              <span className="text-[#0F766E]">
                {strength.level} ({strength.entropyBits} bits)
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white">
              <div
                className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                style={{ width: `${Math.max(10, strength.score)}%` }}
              />
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!password}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-bold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Copy className="h-4 w-4" />
              คัดลอกรหัสผ่าน
            </button>
            <button
              type="button"
              onClick={() => regenerate(options)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#99F6E4] bg-white px-5 py-3 text-sm font-bold text-[#0F766E] hover:bg-[#F0FDFA] cursor-pointer"
            >
              <RefreshCw className="h-4 w-4" />
              สุ่มรหัสผ่านใหม่
            </button>
          </div>
        </div>

        {/* Options Card */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
            <KeyRound className="h-4 w-4 text-[#0F766E]" />
            <h2 className="text-base font-bold text-[#1E293B]">
              ตั้งค่าความยาวและชุดอักขระ
            </h2>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <label htmlFor="pwd-len">ความยาวรหัสผ่าน</label>
              <span className="rounded-lg bg-[#F0FDFA] border border-[#99F6E4] px-2.5 py-0.5 text-sm font-bold text-[#0F766E]">
                {options.length} ตัวอักษร
              </span>
            </div>
            <input
              id="pwd-len"
              type="range"
              min={8}
              max={64}
              value={options.length}
              onChange={(e) => updateOption("length", Number(e.target.value))}
              className="w-full cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-400">
              <span>8 ตัว</span>
              <span>16 ตัว (แนะนำ)</span>
              <span>32 ตัว</span>
              <span>64 ตัว</span>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {(
              [
                { key: "uppercase", label: "ตัวพิมพ์ใหญ่ (A–Z)" },
                { key: "lowercase", label: "ตัวพิมพ์เล็ก (a–z)" },
                { key: "numbers", label: "ตัวเลข (0–9)" },
                { key: "symbols", label: "อักขระพิเศษ (!@#$%)" },
                {
                  key: "excludeSimilar",
                  label: "ตัดอักขระคล้ายกัน (O, 0, I, l, 1)",
                },
              ] as const
            ).map((item) => (
              <label
                key={item.key}
                className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#1E293B] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={options[item.key]}
                  onChange={(e) => updateOption(item.key, e.target.checked)}
                  className="h-4 w-4 accent-[#0F766E]"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

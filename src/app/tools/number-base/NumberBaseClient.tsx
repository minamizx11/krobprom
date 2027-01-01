"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Binary, Copy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { convertNumberBase, type NumberBase } from "@/lib/textStudyCalc";

const BASES: Array<{ base: NumberBase; label: string; placeholder: string }> = [
  { base: 10, label: "ฐาน 10 (Decimal)", placeholder: "เช่น 255 หรือ 18446744073709551615" },
  { base: 2, label: "ฐาน 2 (Binary)", placeholder: "เช่น 11111111" },
  { base: 8, label: "ฐาน 8 (Octal)", placeholder: "เช่น 377" },
  { base: 16, label: "ฐาน 16 (Hexadecimal)", placeholder: "เช่น FF หรือ DEADBEEF" },
];

export function NumberBaseClient() {
  const { showToast } = useToast();
  const [fromBase, setFromBase] = useState<NumberBase>(10);
  const [value, setValue] = useState("2027");

  const result = useMemo(
    () => convertNumberBase(value, fromBase),
    [value, fromBase]
  );

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`คัดลอก${label}แล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="แปลงเลขฐาน 2 / 8 / 10 / 16"
      description="กรอกตัวเลขจากฐานใดก็ได้ ระบบจะแปลงแสดงครบทั้ง 4 ฐานทันทีด้วย BigInt รองรับตัวเลขขนาดใหญ่"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2">
            <Binary className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              เลือกฐานต้นทางและกรอกตัวเลข
            </h2>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BASES.map((b) => (
              <button
                key={b.base}
                type="button"
                onClick={() => setFromBase(b.base)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  fromBase === b.base
                    ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                    : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={
              BASES.find((b) => b.base === fromBase)?.placeholder ?? ""
            }
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-base font-semibold text-slate-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>

        {!result.ok ? (
          <div className="flex items-center gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-medium text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {result.error}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "ฐาน 2 (Binary)", val: result.bin, prefix: "0b" },
              { label: "ฐาน 8 (Octal)", val: result.oct, prefix: "0o" },
              { label: "ฐาน 10 (Decimal)", val: result.dec, prefix: "" },
              { label: "ฐาน 16 (Hexadecimal)", val: result.hex, prefix: "0x" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {row.label}
                  </div>
                  <div className="mt-1 break-all font-mono text-base font-bold text-teal-800 dark:text-teal-300">
                    {row.val}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopy(row.val, row.label)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอก
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolShell>
  );
}

"use client";

import { useState } from "react";
import { Copy, Wand2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { transformFancyText, type FancyTextStyle } from "@/lib/teenLifestyleCalc";

const STYLES: Array<{ id: FancyTextStyle; label: string }> = [
  { id: "bold", label: "Bold Sans (ตัวหนาเท่ๆ)" },
  { id: "italic", label: "Italic (ตัวเอียงมินิมอล)" },
  { id: "script", label: "Script / Cursive (ลายมือหรู)" },
  { id: "monospace", label: "Monospace (สไตล์พิมพ์ดีด)" },
  { id: "bubble", label: "Bubble (วงกลมน่ารัก)" },
  { id: "smallcaps", label: "Small Caps (ตัวพิมพ์เล็กใหญ่)" },
  { id: "vaporwave", label: "Vaporwave (กว้างสไตล์ญี่ปุ่น)" },
];

const DECORATIONS = [
  "✧･ﾟ: *✧･ﾟ:*",
  "♡ ₊˚⊹",
  "⋆｡°✩",
  "✿ ❀ ❁",
  "★彡",
  "˚ ༘♡ ⋆｡˚",
  "╰(*´︶`*)╯♡",
  "✦ ─── ✦",
];

export function FancyTextClient() {
  const { showToast } = useToast();
  const [text, setText] = useState("KrobProm Studio 2027 ✨");

  const copyStr = async (val: string, msg = "คัดลอกข้อความแล้ว") => {
    try {
      await navigator.clipboard.writeText(val);
      showToast(msg, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="ฟอนต์สวย & อักษรพิเศษแต่ง Bio IG / TikTok"
      description="พิมพ์ครั้งเดียวแปลงครบ 7 สไตล์ Unicode พร้อมสัญลักษณ์ตกแต่งน่ารัก คัดลอกไปวางใน Bio ได้ทันที"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <label className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              พิมพ์ข้อความภาษาอังกฤษ / ตัวเลข (คงภาษาไทยและอีโมจิไว้เหมือนเดิม)
            </label>
          </div>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="พิมพ์ชื่อ Bio หรือชื่อเกมที่นี่..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-teal-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              เพิ่มสัญลักษณ์น่ารัก:
            </span>
            {DECORATIONS.map((dec) => (
              <button
                key={dec}
                type="button"
                onClick={() => setText((prev) => `${prev} ${dec}`)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 transition hover:border-teal-500 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {dec}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {STYLES.map((st) => {
            const transformed = transformFancyText(text, st.id);
            return (
              <div
                key={st.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {st.label}
                  </div>
                  <div className="mt-1 break-words text-base font-medium text-slate-900 dark:text-slate-100">
                    {transformed || "—"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void copyStr(transformed, `คัดลอกแบบ ${st.label} แล้ว`)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800"
                >
                  <Copy className="h-3.5 w-3.5" />
                  คัดลอก
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </ToolShell>
  );
}

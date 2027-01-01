"use client";

import React, { useMemo, useState } from "react";
import { Copy, Download } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { renderSafeMarkdownToHtml } from "@/lib/studentWave15Calc";

const SAMPLE_MD = `# โปรเจกต์จบ / README.md

เขียนเอกสารโปรเจกต์ด้วย **Markdown** และดูผลลัพธ์แบบ *เรียลไทม์*

## ฟีเจอร์หลัก
- ทำงาน 100% ในเบราว์เซอร์ (Zero-Upload)
- รองรับโค้ดบล็อกและคำสั่ง \`npm run dev\`
- ดาวน์โหลดเป็นไฟล์ \`.md\` ได้ทันที

> เคล็ดลับ: ใช้สำหรับเขียน README บน GitHub หรือสรุปเลกเชอร์ก่อนสอบ

\`\`\`bash
npm install
npm run dev
\`\`\`
`;

export function MarkdownPreviewClient() {
  const { showToast } = useToast();
  const [markdown, setMarkdown] = useState(SAMPLE_MD);

  const html = useMemo(() => renderSafeMarkdownToHtml(markdown), [markdown]);

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(html);
      showToast("คัดลอกโค้ด HTML แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownloadMd = () => {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ดาวน์โหลดไฟล์ README.md แล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="เขียน & พรีวิว Markdown แบบเรียลไทม์ (README Editor)"
      description="พิมพ์ Markdown ฝั่งซ้าย ดูหน้าตาพรีวิวฝั่งขวาทันที พร้อมปุ่มคัดลอก HTML หรือดาวน์โหลดเป็นไฟล์ .md"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={handleCopyHtml}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
            คัดลอก HTML
          </button>
          <button
            type="button"
            onClick={handleDownloadMd}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            ดาวน์โหลด README.md
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
            <label className="block text-xs font-bold text-slate-600">Markdown Editor</label>
            <textarea
              rows={16}
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              spellCheck={false}
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3 font-mono text-xs text-[#1E293B]"
            />
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-2">
            <div className="text-xs font-bold text-[#0F766E]">Live Preview</div>
            <div
              className="min-h-[340px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

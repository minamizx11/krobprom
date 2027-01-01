"use client";

import React, { useMemo, useState } from "react";
import { Copy, Download, Plus, Trash2 } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { exportTableToCsv, exportTableToMarkdown } from "@/lib/studentWave16Calc";

export function ComparisonTableBuilderClient() {
  const { showToast } = useToast();
  const [headers, setHeaders] = useState<string[]>(["หัวข้อเปรียบเทียบ", "ตัวเลือก A", "ตัวเลือก B"]);
  const [rows, setRows] = useState<string[][]>([
    ["จุดเด่นหลัก", "เร็วและเบา", "ฟีเจอร์ครบ"],
    ["ความเหมาะสม", "โปรเจกต์ขนาดเล็ก–กลาง", "ระบบขนาดใหญ่"],
    ["ค่าใช้จ่าย", "ฟรี", "มีแพ็กเกจเสริม"],
  ]);

  const markdown = useMemo(() => exportTableToMarkdown(headers, rows), [headers, rows]);

  const addRow = () => setRows((prev) => [...prev, headers.map(() => "")]);
  const removeRow = (rIdx: number) =>
    setRows((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== rIdx) : prev));

  const addCol = () => {
    if (headers.length >= 6) return;
    setHeaders((prev) => [...prev, `คอลัมน์ ${prev.length + 1}`]);
    setRows((prev) => prev.map((r) => [...r, ""]));
  };

  const handleCopyMd = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      showToast("คัดลอกตาราง Markdown แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownloadCsv = () => {
    const csv = "\uFEFF" + exportTableToCsv(headers, rows);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "comparison-table.csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("ดาวน์โหลดไฟล์ CSV แล้ว", "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างตารางเปรียบเทียบข้อมูล (Export Markdown / CSV)"
      description="สร้างตารางเปรียบเทียบทฤษฎี สเปก หรือข้อมูลรายงาน แล้วคัดลอกเป็น Markdown (Notion/GitHub) หรือดาวน์โหลด CSV"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มแถว
            </button>
            <button
              type="button"
              onClick={addCol}
              disabled={headers.length >= 6}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              เพิ่มคอลัมน์ ({headers.length}/6)
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyMd}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              คัดลอก Markdown
            </button>
            <button
              type="button"
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B45309] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              ดาวน์โหลด CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
          <table className="w-full min-w-[540px] border-collapse text-sm">
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={ci} className="p-1.5">
                    <input
                      type="text"
                      value={h}
                      onChange={(e) =>
                        setHeaders((prev) => prev.map((x, idx) => (idx === ci ? e.target.value : x)))
                      }
                      className="w-full rounded-lg border border-[#99F6E4] bg-[#F0FDFA] px-2.5 py-2 font-bold text-[#0F766E]"
                    />
                  </th>
                ))}
                <th className="w-10" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {headers.map((_, ci) => (
                    <td key={ci} className="p-1.5">
                      <input
                        type="text"
                        value={row[ci] ?? ""}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r, rIdx) =>
                              rIdx === ri ? r.map((cell, cIdx) => (cIdx === ci ? e.target.value : cell)) : r
                            )
                          )
                        }
                        className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-[#1E293B]"
                      />
                    </td>
                  ))}
                  <td className="p-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => removeRow(ri)}
                      aria-label="ลบแถว"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs space-y-2">
          <div className="text-xs font-bold text-slate-600">พรีวิวโค้ด Markdown</div>
          <pre className="overflow-auto rounded-xl bg-[#0F172A] p-3.5 font-mono text-xs text-slate-100">
            {markdown}
          </pre>
        </div>
      </div>
    </ToolShell>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Copy, Download, Tag } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { generateSkuCode } from "@/lib/laborLandBizCalc";

function parseCommaList(raw: string): string[] {
  return raw
    .split(/[,|\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function SkuGeneratorClient() {
  const { showToast } = useToast();

  const [category, setCategory] = useState("TSHIRT");
  const [attribute, setAttribute] = useState("COTTON");
  const [colorsInput, setColorsInput] = useState("BLK, WHT, NVY");
  const [sizesInput, setSizesInput] = useState("S, M, L, XL");
  const [startNumber, setStartNumber] = useState(1);
  const [separator, setSeparator] = useState("-");

  const generated = useMemo(() => {
    const colors = parseCommaList(colorsInput);
    const sizes = parseCommaList(sizesInput);
    const colorList = colors.length > 0 ? colors : [""];
    const sizeList = sizes.length > 0 ? sizes : [""];

    const rows: Array<{
      sku: string;
      category: string;
      attribute: string;
      color: string;
      size: string;
    }> = [];

    let num = Math.max(0, startNumber);
    for (const c of colorList) {
      for (const s of sizeList) {
        if (rows.length >= 200) break; // safety cap
        rows.push({
          sku: generateSkuCode(category, attribute, c, s, num, separator),
          category: category.trim().toUpperCase(),
          attribute: attribute.trim().toUpperCase(),
          color: c.toUpperCase(),
          size: s.toUpperCase(),
        });
        num += 1;
      }
    }
    return rows;
  }, [category, attribute, colorsInput, sizesInput, startNumber, separator]);

  const handleCopyAll = async () => {
    try {
      const text = generated.map((r) => r.sku).join("\n");
      await navigator.clipboard.writeText(text);
      showToast(`คัดลอกรหัส SKU ทั้งหมด ${generated.length} รายการแล้ว`, "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  const handleDownloadCsv = () => {
    const header = "SKU,Category,Attribute,Color,Size";
    const lines = generated.map((r) =>
      [r.sku, r.category, r.attribute, r.color, r.size]
        .map((v) => `"${v.replace(/"/g, '""')}"`)
        .join(",")
    );
    // Add UTF-8 BOM for Excel compatibility
    const csvContent = "\uFEFF" + [header, ...lines].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `krobprom-sku-${generated.length}.csv`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`ดาวน์โหลดไฟล์ CSV (${generated.length} รายการ) แล้ว`, "success");
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="สร้างรหัสสินค้า SKU อัตโนมัติ (Bulk + CSV)"
      description="จับคู่หมวดหมู่ ชนิด สี และไซซ์ เพื่อสร้างชุดรหัส SKU มาตรฐานตัวพิมพ์ใหญ่พร้อมดาวน์โหลด CSV"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center gap-2">
            <Tag className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              กำหนดโครงสร้างรหัส SKU
            </h2>
          </div>

          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  หมวดหมู่ (Category)
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="TSHIRT"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs uppercase text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ชนิด / รุ่น (Attribute)
                </label>
                <input
                  type="text"
                  value={attribute}
                  onChange={(e) => setAttribute(e.target.value)}
                  placeholder="COTTON"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs uppercase text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                สี / รุ่นย่อย (คั่นด้วยเครื่องหมายจุลภาค ,)
              </label>
              <input
                type="text"
                value={colorsInput}
                onChange={(e) => setColorsInput(e.target.value)}
                placeholder="BLK, WHT, NVY"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                ไซซ์ / ขนาด (คั่นด้วยเครื่องหมายจุลภาค ,)
              </label>
              <input
                type="text"
                value={sizesInput}
                onChange={(e) => setSizesInput(e.target.value)}
                placeholder="S, M, L, XL"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  เลขรันเริ่มต้น
                </label>
                <input
                  type="number"
                  min={1}
                  max={9999}
                  value={startNumber}
                  onChange={(e) =>
                    setStartNumber(Math.max(1, Number(e.target.value)))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ตัวคั่น (Separator)
                </label>
                <select
                  value={separator}
                  onChange={(e) => setSeparator(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                >
                  <option value="-">ขีดกลาง ( - )</option>
                  <option value="_">ขีดล่าง ( _ )</option>
                  <option value="">ติดกันไม่มีขีด</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              ชุดรหัส SKU ที่สร้างได้ ({generated.length} รายการ)
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void handleCopyAll()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200"
              >
                <Copy className="h-3.5 w-3.5" />
                คัดลอกทั้งหมด
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800"
              >
                <Download className="h-3.5 w-3.5" />
                ดาวน์โหลด CSV
              </button>
            </div>
          </div>

          <div className="max-h-[380px] overflow-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <tr>
                  <th className="px-3.5 py-2 font-semibold">#</th>
                  <th className="px-3.5 py-2 font-semibold">รหัส SKU</th>
                  <th className="px-3.5 py-2 font-semibold">สี/รุ่น</th>
                  <th className="px-3.5 py-2 font-semibold">ไซซ์</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {generated.map((row, idx) => (
                  <tr
                    key={`${row.sku}-${idx}`}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-3.5 py-2 text-slate-400">{idx + 1}</td>
                    <td className="px-3.5 py-2 font-mono font-bold text-teal-800 dark:text-teal-300">
                      {row.sku}
                    </td>
                    <td className="px-3.5 py-2 text-slate-600 dark:text-slate-300">
                      {row.color || "-"}
                    </td>
                    <td className="px-3.5 py-2 text-slate-600 dark:text-slate-300">
                      {row.size || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

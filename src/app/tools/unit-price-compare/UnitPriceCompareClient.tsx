"use client";

import { useMemo, useState } from "react";
import { Plus, ShoppingBasket, Trash2, Trophy } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { compareUnitPrice } from "@/lib/laborLandBizCalc";

interface ItemRow {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export function UnitPriceCompareClient() {
  const [unitLabel, setUnitLabel] = useState("กรัม");
  const [rows, setRows] = useState<ItemRow[]>([
    { id: 1, name: "แพ็กเล็ก (ซอง)", price: 45, quantity: 200 },
    { id: 2, name: "แพ็กกลาง (ขวด)", price: 99, quantity: 500 },
    { id: 3, name: "แพ็กใหญ่ (แกลลอน)", price: 175, quantity: 1000 },
  ]);

  const ranked = useMemo(
    () =>
      compareUnitPrice(
        rows.map((r) => ({
          name: r.name.trim() || `รายการ #${r.id}`,
          price: r.price,
          quantity: r.quantity,
          unitLabel,
        }))
      ),
    [rows, unitLabel]
  );

  const handleAdd = () => {
    if (rows.length >= 6) return;
    const nextId = Math.max(0, ...rows.map((r) => r.id)) + 1;
    setRows([
      ...rows,
      { id: nextId, name: `ตัวเลือกที่ ${rows.length + 1}`, price: 100, quantity: 500 },
    ]);
  };

  const handleRemove = (id: number) => {
    if (rows.length <= 2) return;
    setRows(rows.filter((r) => r.id !== id));
  };

  const updateRow = (id: number, patch: Partial<ItemRow>) => {
    setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="เทียบราคาสินค้าต่อหน่วย (หาความคุ้มค่า)"
      description="กรอกราคาและปริมาณสินค้า 2–6 รายการ เพื่อเทียบราคาต่อหน่วยและไฮไลต์ตัวที่คุ้มที่สุดทันที"
      clientSideNote
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShoppingBasket className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                รายการสินค้าที่ต้องการเทียบ ({rows.length}/6)
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={unitLabel}
                onChange={(e) => setUnitLabel(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="กรัม">หน่วย: กรัม</option>
                <option value="มล.">หน่วย: มล.</option>
                <option value="ชิ้น">หน่วย: ชิ้น</option>
                <option value="แผ่น">หน่วย: แผ่น</option>
              </select>
              <button
                type="button"
                onClick={handleAdd}
                disabled={rows.length >= 6}
                className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800 disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" />
                เพิ่มรายการ
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {rows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-12 items-end gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50"
              >
                <div className="col-span-12 sm:col-span-5">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    ชื่อสินค้า / ขนาด
                  </label>
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) => updateRow(row.id, { name: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    ราคา (บาท)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={row.price}
                    onChange={(e) =>
                      updateRow(row.id, { price: Math.max(0, Number(e.target.value)) })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <label className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    ปริมาณ ({unitLabel})
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={row.quantity}
                    onChange={(e) =>
                      updateRow(row.id, {
                        quantity: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
                <div className="col-span-2 flex justify-end sm:col-span-1">
                  <button
                    type="button"
                    onClick={() => handleRemove(row.id)}
                    disabled={rows.length <= 2}
                    title="ลบรายการ"
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200 hover:text-red-600 disabled:opacity-30 dark:hover:bg-slate-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              ผลการจัดอันดับความคุ้มค่า
            </h3>
            <div className="space-y-2.5">
              {ranked.map((item) => (
                <div
                  key={`${item.rank}-${item.name}`}
                  className={`rounded-xl border p-3.5 ${
                    item.isBest
                      ? "border-teal-500 bg-teal-50/80 dark:border-teal-600 dark:bg-teal-950/50"
                      : "border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {item.isBest && (
                        <Trophy className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                      )}
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        #{item.rank} {item.name}
                      </span>
                    </div>
                    {item.isBest && (
                      <span className="rounded-full bg-teal-700 px-2 py-0.5 text-[10px] font-bold text-white">
                        คุ้มที่สุด
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between text-xs">
                    <span className="font-mono text-base font-bold text-teal-800 dark:text-teal-300">
                      {item.unitPrice.toFixed(4)} ฿ / {item.unitLabel}
                    </span>
                    {item.savingPctVsWorst > 0 && (
                      <span className="font-semibold text-amber-700 dark:text-amber-400">
                        ถูกกว่าตัวแพงสุด {item.savingPctVsWorst}%
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

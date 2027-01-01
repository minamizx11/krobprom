"use client";

import React, { useState } from "react";
import { Ruler } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

type SizeTab = "men-shoes" | "women-shoes" | "clothing";

interface ShoeRow {
  cm: number;
  eu: string;
  us: string;
  uk: string;
}

const MEN_SHOES: ShoeRow[] = [
  { cm: 24.0, eu: "38.5", us: "6", uk: "5.5" },
  { cm: 24.5, eu: "39", us: "6.5", uk: "6" },
  { cm: 25.0, eu: "40", us: "7", uk: "6" },
  { cm: 25.5, eu: "40.5", us: "7.5", uk: "6.5" },
  { cm: 26.0, eu: "41", us: "8", uk: "7" },
  { cm: 26.5, eu: "42", us: "8.5", uk: "7.5" },
  { cm: 27.0, eu: "42.5", us: "9", uk: "8" },
  { cm: 27.5, eu: "43", us: "9.5", uk: "8.5" },
  { cm: 28.0, eu: "44", us: "10", uk: "9" },
  { cm: 28.5, eu: "44.5", us: "10.5", uk: "9.5" },
  { cm: 29.0, eu: "45", us: "11", uk: "10" },
  { cm: 30.0, eu: "46", us: "12", uk: "11" },
];

const WOMEN_SHOES: ShoeRow[] = [
  { cm: 22.0, eu: "35.5", us: "5", uk: "2.5" },
  { cm: 22.5, eu: "36", us: "5.5", uk: "3" },
  { cm: 23.0, eu: "36.5", us: "6", uk: "3.5" },
  { cm: 23.5, eu: "37.5", us: "6.5", uk: "4" },
  { cm: 24.0, eu: "38", us: "7", uk: "4.5" },
  { cm: 24.5, eu: "38.5", us: "7.5", uk: "5" },
  { cm: 25.0, eu: "39", us: "8", uk: "5.5" },
  { cm: 25.5, eu: "40", us: "8.5", uk: "6" },
  { cm: 26.0, eu: "40.5", us: "9", uk: "6.5" },
  { cm: 26.5, eu: "41", us: "9.5", uk: "7" },
];

const CLOTHING_SIZES = [
  { size: "XS", chestIn: "32–34", chestCm: "81–86", waistIn: "26–28", waistCm: "66–71" },
  { size: "S", chestIn: "35–37", chestCm: "89–94", waistIn: "29–31", waistCm: "74–79" },
  { size: "M", chestIn: "38–40", chestCm: "97–102", waistIn: "32–34", waistCm: "81–86" },
  { size: "L", chestIn: "41–43", chestCm: "104–109", waistIn: "35–37", waistCm: "89–94" },
  { size: "XL", chestIn: "44–46", chestCm: "112–117", waistIn: "38–40", waistCm: "97–102" },
  { size: "2XL", chestIn: "47–49", chestCm: "119–124", waistIn: "41–43", waistCm: "104–109" },
  { size: "3XL", chestIn: "50–52", chestCm: "127–132", waistIn: "44–46", waistCm: "112–117" },
];

export function SizeConverterClient() {
  const [tab, setTab] = useState<SizeTab>("men-shoes");
  const [selectedCm, setSelectedCm] = useState<number>(26.5);
  const [selectedClothing, setSelectedClothing] = useState<string>("M");

  const activeShoes = tab === "men-shoes" ? MEN_SHOES : WOMEN_SHOES;
  const matchedShoe =
    activeShoes.find((r) => r.cm === selectedCm) ??
    activeShoes.reduce((prev, curr) =>
      Math.abs(curr.cm - selectedCm) < Math.abs(prev.cm - selectedCm)
        ? curr
        : prev
    );

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="เทียบไซซ์เสื้อผ้า & รองเท้า"
      description="เทียบไซซ์รองเท้าชาย/หญิงจากความยาวเท้า (CM) เป็น EU / US / UK และตารางเทียบไซซ์เสื้อผ้า XS–3XL ทั้งหน่วยนิ้วและเซนติเมตร ช่วยลดโอกาสสั่งไซซ์ผิดตอนช้อปออนไลน์"
      disclaimer="ขนาดมาตรฐานอาจแตกต่างกัน 0.5–1 ไซซ์ตามแบรนด์และทรงรองเท้า (เช่น หน้าเท้ากว้าง) แนะนำยึดความยาวเท้าเป็นเซนติเมตร (CM / JP) เป็นหลัก"
    >
      <div className="space-y-5">
        {/* Tabs */}
        <div
          className="inline-flex flex-wrap rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          role="tablist"
        >
          {(
            [
              { id: "men-shoes", label: "รองเท้าชาย" },
              { id: "women-shoes", label: "รองเท้าหญิง" },
              { id: "clothing", label: "เสื้อผ้า (XS–3XL)" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                tab === t.id
                  ? "bg-[#0F766E] text-white"
                  : "text-slate-600 hover:text-[#0F766E]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Shoes View */}
        {tab !== "clothing" ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
                  <Ruler className="h-4 w-4 text-[#0F766E]" />
                  <span>เลือกความยาวเท้า (CM)</span>
                </div>
                <select
                  value={matchedShoe.cm}
                  onChange={(e) => setSelectedCm(Number(e.target.value))}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-bold text-[#0F766E]"
                >
                  {activeShoes.map((row) => (
                    <option key={row.cm} value={row.cm}>
                      {row.cm.toFixed(1)} ซม. (EU {row.eu} / US {row.us})
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  {[
                    { label: "CM / JP", val: `${matchedShoe.cm.toFixed(1)} ซม.` },
                    { label: "EU", val: matchedShoe.eu },
                    { label: "US", val: matchedShoe.us },
                    { label: "UK", val: matchedShoe.uk },
                  ].map((box) => (
                    <div
                      key={box.label}
                      className="rounded-xl border border-[#99F6E4] bg-[#F0FDFA] p-3 text-center"
                    >
                      <p className="text-[11px] font-semibold text-slate-500">
                        {box.label}
                      </p>
                      <p className="mt-0.5 text-lg font-bold text-[#0F766E]">
                        {box.val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs overflow-x-auto">
              <table className="w-full text-center text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-slate-500">
                    <th className="py-2 font-bold">ความยาวเท้า (CM)</th>
                    <th className="py-2 font-bold">EU</th>
                    <th className="py-2 font-bold">US</th>
                    <th className="py-2 font-bold">UK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {activeShoes.map((row) => {
                    const active = row.cm === matchedShoe.cm;
                    return (
                      <tr
                        key={row.cm}
                        onClick={() => setSelectedCm(row.cm)}
                        className={`cursor-pointer transition-colors ${
                          active
                            ? "bg-[#F0FDFA] font-bold text-[#0F766E]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <td className="py-2.5">{row.cm.toFixed(1)} ซม.</td>
                        <td className="py-2.5">{row.eu}</td>
                        <td className="py-2.5">{row.us}</td>
                        <td className="py-2.5">{row.uk}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* Clothing View */
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap gap-2">
              {CLOTHING_SIZES.map((c) => (
                <button
                  key={c.size}
                  type="button"
                  onClick={() => setSelectedClothing(c.size)}
                  className={`rounded-xl border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                    selectedClothing === c.size
                      ? "border-[#0F766E] bg-[#0F766E] text-white"
                      : "border-[#E2E8F0] text-slate-600"
                  }`}
                >
                  {c.size}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-center text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-slate-500">
                    <th className="py-2 font-bold">ไซซ์</th>
                    <th className="py-2 font-bold">รอบอก (นิ้ว)</th>
                    <th className="py-2 font-bold">รอบอก (ซม.)</th>
                    <th className="py-2 font-bold">รอบเอว (นิ้ว)</th>
                    <th className="py-2 font-bold">รอบเอว (ซม.)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {CLOTHING_SIZES.map((row) => {
                    const active = row.size === selectedClothing;
                    return (
                      <tr
                        key={row.size}
                        onClick={() => setSelectedClothing(row.size)}
                        className={`cursor-pointer ${
                          active
                            ? "bg-[#F0FDFA] font-bold text-[#0F766E]"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <td className="py-2.5 font-bold">{row.size}</td>
                        <td className="py-2.5">{row.chestIn}&rdquo;</td>
                        <td className="py-2.5">{row.chestCm} ซม.</td>
                        <td className="py-2.5">{row.waistIn}&rdquo;</td>
                        <td className="py-2.5">{row.waistCm} ซม.</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

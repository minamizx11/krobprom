"use client";

import React, { useMemo, useState } from "react";
import { Ruler } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";

interface ShoeSizeRow {
  cm: number;
  eu: string;
  usMen: string;
  usWomen: string;
  uk: string;
}

const SHOE_TABLE: ShoeSizeRow[] = [
  { cm: 22.5, eu: "36", usMen: "4.5", usWomen: "5.5", uk: "3.5" },
  { cm: 23.0, eu: "36.5–37", usMen: "5", usWomen: "6", uk: "4" },
  { cm: 23.5, eu: "37.5", usMen: "5.5", usWomen: "6.5", uk: "4.5" },
  { cm: 24.0, eu: "38–38.5", usMen: "6", usWomen: "7", uk: "5" },
  { cm: 24.5, eu: "39", usMen: "6.5", usWomen: "7.5", uk: "5.5" },
  { cm: 25.0, eu: "40", usMen: "7", usWomen: "8.5", uk: "6" },
  { cm: 25.5, eu: "40.5", usMen: "7.5", usWomen: "9", uk: "6.5" },
  { cm: 26.0, eu: "41", usMen: "8", usWomen: "9.5", uk: "7" },
  { cm: 26.5, eu: "42", usMen: "8.5", usWomen: "10", uk: "7.5" },
  { cm: 27.0, eu: "42.5", usMen: "9", usWomen: "10.5", uk: "8" },
  { cm: 27.5, eu: "43", usMen: "9.5", usWomen: "11", uk: "8.5" },
  { cm: 28.0, eu: "44", usMen: "10", usWomen: "11.5", uk: "9" },
  { cm: 28.5, eu: "44.5", usMen: "10.5", usWomen: "12", uk: "9.5" },
  { cm: 29.0, eu: "45", usMen: "11", usWomen: "12.5", uk: "10" },
  { cm: 30.0, eu: "46", usMen: "12", usWomen: "13.5", uk: "11" },
];

const APPAREL_TABLE = [
  { label: "XS", chestIn: "32–34", chestCm: "81–86", waistIn: "26–28", jpTh: "S" },
  { label: "S", chestIn: "35–37", chestCm: "89–94", waistIn: "28–30", jpTh: "M" },
  { label: "M", chestIn: "38–40", chestCm: "96–102", waistIn: "31–33", jpTh: "L" },
  { label: "L", chestIn: "41–43", chestCm: "104–109", waistIn: "34–36", jpTh: "XL" },
  { label: "XL", chestIn: "44–46", chestCm: "112–117", waistIn: "37–39", jpTh: "2XL" },
  { label: "2XL", chestIn: "47–49", chestCm: "119–124", waistIn: "40–42", jpTh: "3XL" },
];

export function ShoeApparelSizeGuideClient() {
  const [tab, setTab] = useState<"shoes" | "apparel">("shoes");
  const [footCm, setFootCm] = useState(26.0);

  const closestShoe = useMemo(() => {
    return SHOE_TABLE.reduce((best, row) =>
      Math.abs(row.cm - footCm) < Math.abs(best.cm - footCm) ? row : best
    );
  }, [footCm]);

  return (
    <ToolShell
      categoryLabel="การเงิน & ชีวิตประจำวัน"
      title="ตารางเทียบไซซ์รองเท้า & เสื้อผ้า (CM / EU / US / UK)"
      description="วัดความยาวเท้าเป็นเซนติเมตรเพื่อเทียบไซซ์รองเท้า EU, US ชาย-หญิง และ UK รวมถึงตารางเทียบไซซ์เสื้อผ้าสากลกับไซซ์เอเชีย"
    >
      <div className="space-y-5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("shoes")}
            className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
              tab === "shoes"
                ? "bg-[#0F766E] text-white"
                : "border border-[#CBD5E1] bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            👟 เทียบไซซ์รองเท้า
          </button>
          <button
            type="button"
            onClick={() => setTab("apparel")}
            className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
              tab === "apparel"
                ? "bg-[#0F766E] text-white"
                : "border border-[#CBD5E1] bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            👕 เทียบไซซ์เสื้อผ้า
          </button>
        </div>

        {tab === "shoes" ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold text-[#0F766E] flex items-center gap-1.5">
                  <Ruler className="h-4 w-4" />
                  เลือกความยาวเท้า (ซม. / JP): <span className="text-base">{footCm.toFixed(1)} cm</span>
                </label>
                <span className="text-[11px] text-slate-500">
                  แนะนำ: วัดส้นเท้าถึงปลายนิ้วที่ยาวที่สุดแล้วบวกเผื่อ 0.5 ซม.
                </span>
              </div>
              <input
                type="range"
                min={22.5}
                max={30.0}
                step={0.5}
                value={footCm}
                onChange={(e) => setFootCm(Number(e.target.value))}
                className="w-full accent-[#0F766E]"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="rounded-xl bg-white p-3 border border-[#99F6E4] text-center">
                  <p className="text-[11px] text-slate-500">EU / ไทย</p>
                  <p className="text-xl font-extrabold text-[#0F766E]">{closestShoe.eu}</p>
                </div>
                <div className="rounded-xl bg-white p-3 border border-[#99F6E4] text-center">
                  <p className="text-[11px] text-slate-500">US (ชาย)</p>
                  <p className="text-xl font-extrabold text-[#1E293B]">{closestShoe.usMen}</p>
                </div>
                <div className="rounded-xl bg-white p-3 border border-[#99F6E4] text-center">
                  <p className="text-[11px] text-slate-500">US (หญิง)</p>
                  <p className="text-xl font-extrabold text-[#1E293B]">{closestShoe.usWomen}</p>
                </div>
                <div className="rounded-xl bg-white p-3 border border-[#99F6E4] text-center">
                  <p className="text-[11px] text-slate-500">UK</p>
                  <p className="text-xl font-extrabold text-[#D97706]">{closestShoe.uk}</p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#F8FAFC] text-slate-600 border-b border-[#E2E8F0]">
                  <tr>
                    <th className="px-4 py-2.5">CM / JP</th>
                    <th className="px-4 py-2.5">EU</th>
                    <th className="px-4 py-2.5">US (ชาย)</th>
                    <th className="px-4 py-2.5">US (หญิง)</th>
                    <th className="px-4 py-2.5">UK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SHOE_TABLE.map((r) => {
                    const active = r.cm === closestShoe.cm;
                    return (
                      <tr key={r.cm} className={active ? "bg-[#F0FDFA] font-bold text-[#0F766E]" : ""}>
                        <td className="px-4 py-2">{r.cm.toFixed(1)} cm</td>
                        <td className="px-4 py-2">{r.eu}</td>
                        <td className="px-4 py-2">{r.usMen}</td>
                        <td className="px-4 py-2">{r.usWomen}</td>
                        <td className="px-4 py-2">{r.uk}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#F8FAFC] text-slate-600 border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-4 py-2.5">ไซซ์สากล (US / EU)</th>
                  <th className="px-4 py-2.5">รอบอก (นิ้ว)</th>
                  <th className="px-4 py-2.5">รอบอก (ซม.)</th>
                  <th className="px-4 py-2.5">รอบเอว (นิ้ว)</th>
                  <th className="px-4 py-2.5">เทียบไซซ์เอเชีย / ไทย</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {APPAREL_TABLE.map((a) => (
                  <tr key={a.label} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-2.5 font-extrabold text-[#0F766E]">{a.label}</td>
                    <td className="px-4 py-2.5">{a.chestIn}&quot;</td>
                    <td className="px-4 py-2.5">{a.chestCm} cm</td>
                    <td className="px-4 py-2.5">{a.waistIn}&quot;</td>
                    <td className="px-4 py-2.5 font-bold text-[#1E293B]">{a.jpTh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-[11px] text-slate-500">
          * ไซซ์จริงอาจคลาดเคลื่อนเล็กน้อยตามทรงและมาตรฐานของแต่ละแบรนด์ ควรเทียบค่าความยาวเป็น CM หรือรอบอกเป็นนิ้วเป็นหลัก
        </p>
      </div>
    </ToolShell>
  );
}

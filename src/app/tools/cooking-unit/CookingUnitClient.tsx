"use client";

import React, { useMemo, useState } from "react";
import { ChefHat, Scale } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import {
  convertCookingUnit,
  scaleRecipe,
  type CookingUnit,
} from "@/lib/dailyLifeCalc";

type CookingTab = "volume" | "weight" | "temp" | "scale";

const VOLUME_UNITS: { id: CookingUnit; label: string }[] = [
  { id: "cup", label: "ถ้วยตวง (cup = 240 ml)" },
  { id: "tbsp", label: "ช้อนโต๊ะ (tbsp = 15 ml)" },
  { id: "tsp", label: "ช้อนชา (tsp = 5 ml)" },
  { id: "ml", label: "มิลลิลิตร (ml)" },
  { id: "l", label: "ลิตร (L)" },
];

const WEIGHT_UNITS: { id: CookingUnit; label: string }[] = [
  { id: "g", label: "กรัม (g)" },
  { id: "kg", label: "กิโลกรัม (kg)" },
  { id: "oz", label: "ออนซ์ (oz)" },
  { id: "lb", label: "ปอนด์ (lb)" },
];

export function CookingUnitClient() {
  const [tab, setTab] = useState<CookingTab>("volume");

  // Converter state
  const [val, setVal] = useState<string>("1");
  const [volFrom, setVolFrom] = useState<CookingUnit>("cup");
  const [volTo, setVolTo] = useState<CookingUnit>("ml");
  const [wtFrom, setWtFrom] = useState<CookingUnit>("g");
  const [wtTo, setWtTo] = useState<CookingUnit>("oz");
  const [tempFrom, setTempFrom] = useState<CookingUnit>("C");

  // Recipe scaler state
  const [baseServings, setBaseServings] = useState<string>("2");
  const [targetServings, setTargetServings] = useState<string>("5");
  const [ingredientAmt, setIngredientAmt] = useState<string>("200");
  const [ingredientUnit, setIngredientUnit] = useState<string>("กรัม");

  const converted = useMemo(() => {
    const n = Number(val) || 0;
    if (tab === "volume") return convertCookingUnit(n, volFrom, volTo);
    if (tab === "weight") return convertCookingUnit(n, wtFrom, wtTo);
    if (tab === "temp") {
      return convertCookingUnit(n, tempFrom, tempFrom === "C" ? "F" : "C");
    }
    return 0;
  }, [tab, val, volFrom, volTo, wtFrom, wtTo, tempFrom]);

  const scaled = useMemo(
    () =>
      scaleRecipe(
        Number(ingredientAmt) || 0,
        Number(baseServings) || 1,
        Number(targetServings) || 1
      ),
    [ingredientAmt, baseServings, targetServings]
  );

  return (
    <ToolShell
      categoryLabel="สิทธิ & คุ้มครองผู้บริโภค"
      title="แปลงหน่วยตวงทำอาหาร & อบขนม"
      description="แปลงหน่วยปริมาตร (ถ้วย/ช้อนโต๊ะ/ช้อนชา/มล.), น้ำหนัก (กรัม/ออนซ์/ปอนด์), อุณหภูมิเตาอบ (°C ⇄ °F) และตัวคูณปรับสัดส่วนสูตรอาหารตามจำนวนเสิร์ฟ"
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <div
          className="inline-flex flex-wrap rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs"
          role="tablist"
        >
          {(
            [
              { id: "volume", label: "ปริมาตร (ถ้วย/ช้อน)" },
              { id: "weight", label: "น้ำหนัก (กรัม/ออนซ์)" },
              { id: "temp", label: "เตาอบ (°C ⇄ °F)" },
              { id: "scale", label: "คูณปรับสูตรอาหาร" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => {
                setTab(t.id);
                if (t.id === "temp") setVal("180");
                else if (t.id === "volume") setVal("1");
                else if (t.id === "weight") setVal("100");
              }}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold cursor-pointer ${
                tab === t.id ? "bg-[#0F766E] text-white" : "text-slate-600"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab !== "scale" ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <ChefHat className="h-4 w-4 text-[#0F766E]" />
              <span>กรอกค่าที่ต้องการแปลง</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  จำนวน
                </label>
                <input
                  type="number"
                  step="any"
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3.5 py-2.5 text-base font-bold text-[#0F766E]"
                />
              </div>

              {tab === "volume" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      จากหน่วย
                    </label>
                    <select
                      value={volFrom}
                      onChange={(e) => setVolFrom(e.target.value as CookingUnit)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                    >
                      {VOLUME_UNITS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      เป็นหน่วย
                    </label>
                    <select
                      value={volTo}
                      onChange={(e) => setVolTo(e.target.value as CookingUnit)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                    >
                      {VOLUME_UNITS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {tab === "weight" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      จากหน่วย
                    </label>
                    <select
                      value={wtFrom}
                      onChange={(e) => setWtFrom(e.target.value as CookingUnit)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                    >
                      {WEIGHT_UNITS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      เป็นหน่วย
                    </label>
                    <select
                      value={wtTo}
                      onChange={(e) => setWtTo(e.target.value as CookingUnit)}
                      className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2.5 text-xs font-bold"
                    >
                      {WEIGHT_UNITS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {tab === "temp" && (
                <div className="sm:col-span-2 flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() => setTempFrom("C")}
                    className={`flex-1 rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                      tempFrom === "C"
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    °C (เซลเซียส) → °F (ฟาเรนไฮต์)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTempFrom("F")}
                    className={`flex-1 rounded-xl border py-2.5 text-xs font-bold cursor-pointer ${
                      tempFrom === "F"
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                        : "border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    °F (ฟาเรนไฮต์) → °C (เซลเซียส)
                  </button>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 text-center">
              <p className="text-xs font-bold text-[#0F766E]">ผลลัพธ์</p>
              <p className="mt-1 text-3xl font-bold text-[#115E59]">
                {converted.toLocaleString("th-TH", {
                  maximumFractionDigits: 2,
                })}{" "}
                {tab === "volume"
                  ? volTo
                  : tab === "weight"
                    ? wtTo
                    : tempFrom === "C"
                      ? "°F"
                      : "°C"}
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1E293B]">
              <Scale className="h-4 w-4 text-[#0F766E]" />
              <span>ปรับคูณสูตรอาหารตามจำนวนเสิร์ฟ</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  สูตรต้นฉบับสำหรับ (เสิร์ฟ/ที่)
                </label>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={baseServings}
                  onChange={(e) => setBaseServings(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ต้องการทำจริง (เสิร์ฟ/ที่)
                </label>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={targetServings}
                  onChange={(e) => setTargetServings(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold text-[#0F766E]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ปริมาณวัตถุดิบตามสูตรเดิม
                </label>
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={ingredientAmt}
                  onChange={(e) => setIngredientAmt(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  หน่วยวัตถุดิบ
                </label>
                <input
                  type="text"
                  value={ingredientUnit}
                  onChange={(e) => setIngredientUnit(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-5 text-center">
              <p className="text-xs font-bold text-[#0F766E]">
                ปริมาณที่ต้องใช้สำหรับ {targetServings} เสิร์ฟ
              </p>
              <p className="mt-1 text-3xl font-bold text-[#115E59]">
                {scaled.toLocaleString("th-TH", { maximumFractionDigits: 2 })}{" "}
                {ingredientUnit}
              </p>
            </div>
          </div>
        )}
      </div>
    </ToolShell>
  );
}

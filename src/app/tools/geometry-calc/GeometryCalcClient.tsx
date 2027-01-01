"use client";

import { useState } from "react";
import { Shapes } from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { calculateGeometry, type GeometryShape } from "@/lib/textStudyCalc";

interface ShapeConfig {
  id: GeometryShape;
  label: string;
  dim: "2D" | "3D";
  fields: Array<{ key: string; label: string; defaultVal: number }>;
}

const SHAPES: ShapeConfig[] = [
  {
    id: "rectangle",
    label: "สี่เหลี่ยมผืนผ้า",
    dim: "2D",
    fields: [
      { key: "width", label: "กว้าง", defaultVal: 10 },
      { key: "height", label: "ยาว", defaultVal: 20 },
    ],
  },
  {
    id: "triangle",
    label: "สามเหลี่ยม",
    dim: "2D",
    fields: [
      { key: "base", label: "ฐาน", defaultVal: 10 },
      { key: "height", label: "สูง", defaultVal: 8 },
    ],
  },
  {
    id: "circle",
    label: "วงกลม",
    dim: "2D",
    fields: [{ key: "radius", label: "รัศมี (r)", defaultVal: 7 }],
  },
  {
    id: "trapezoid",
    label: "สี่เหลี่ยมคางหมู",
    dim: "2D",
    fields: [
      { key: "baseA", label: "ด้านคู่ขนาน a", defaultVal: 8 },
      { key: "baseB", label: "ด้านคู่ขนาน b", defaultVal: 14 },
      { key: "height", label: "สูง (h)", defaultVal: 6 },
    ],
  },
  {
    id: "cylinder",
    label: "ทรงกระบอก",
    dim: "3D",
    fields: [
      { key: "radius", label: "รัศมีฐาน (r)", defaultVal: 5 },
      { key: "height", label: "ความสูง (h)", defaultVal: 12 },
    ],
  },
  {
    id: "sphere",
    label: "ทรงกลม",
    dim: "3D",
    fields: [{ key: "radius", label: "รัศมี (r)", defaultVal: 6 }],
  },
  {
    id: "cone",
    label: "ทรงกรวย",
    dim: "3D",
    fields: [
      { key: "radius", label: "รัศมีฐาน (r)", defaultVal: 5 },
      { key: "height", label: "ความสูงตรง (h)", defaultVal: 12 },
    ],
  },
];

export function GeometryCalcClient() {
  const [shape, setShape] = useState<GeometryShape>("cylinder");
  const [params, setParams] = useState<Record<string, number>>({
    radius: 5,
    height: 12,
  });

  const activeShape = SHAPES.find((s) => s.id === shape) ?? SHAPES[0];
  const result = calculateGeometry(shape, params);

  const handleSelectShape = (cfg: ShapeConfig) => {
    setShape(cfg.id);
    const next: Record<string, number> = {};
    for (const f of cfg.fields) {
      next[f.key] = f.defaultVal;
    }
    setParams(next);
  };

  return (
    <ToolShell
      categoryLabel="ทำงาน & การเรียน"
      title="คำนวณพื้นที่ & ปริมาตรเรขาคณิต"
      description="เลือกรูปทรง 2D หรือ 3D กรอกความยาวด้าน/รัศมี แสดงทั้งสูตรคำนวณ พื้นที่ผิว และปริมาตรทันที"
      clientSideNote
    >
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {SHAPES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectShape(s)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                shape === s.id
                  ? "border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/70 dark:text-teal-200"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {s.label}{" "}
              <span className="ml-1 rounded bg-slate-200/80 px-1 py-0.5 text-[10px] dark:bg-slate-700">
                {s.dim}
              </span>
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center gap-2">
              <Shapes className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                ค่าพารามิเตอร์: {activeShape.label}
              </h2>
            </div>

            <div className="space-y-3.5">
              {activeShape.fields.map((f) => (
                <div key={f.key}>
                  <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {f.label}
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={params[f.key] ?? 0}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        [f.key]: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 dark:border-teal-800 dark:bg-teal-950/40">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                {result.primaryLabel}
              </div>
              <div className="mt-2 text-3xl font-bold text-teal-900 dark:text-teal-100">
                {result.primaryValue.toLocaleString("th-TH", {
                  maximumFractionDigits: 4,
                })}
              </div>
              <div className="mt-2 rounded-lg bg-white/80 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                สูตร: {result.primaryFormula}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
              <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                {result.secondaryLabel}
              </div>
              <div className="mt-2 text-3xl font-bold text-amber-700 dark:text-amber-400">
                {result.secondaryValue.toLocaleString("th-TH", {
                  maximumFractionDigits: 4,
                })}
              </div>
              <div className="mt-2 rounded-lg bg-white/80 px-2.5 py-1 font-mono text-xs text-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
                สูตร: {result.secondaryFormula}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolShell>
  );
}

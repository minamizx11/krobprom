"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  CheckSquare,
  Copy,
  Download,
  FileText,
  Printer,
  RotateCcw,
  Share2,
  Sliders,
  Sparkles,
  Square,
  Zap,
} from "lucide-react";
import { ToolShell } from "@/components/ToolShell";
import { useToast } from "@/components/Toast";
import { getCategoryLabel } from "@/data/toolMeta";
import {
  convertUnitValue,
  evaluateFormula,
  evaluateScorecard,
  formatNumber,
  renderTemplateBody,
  runTextUtility,
  type ChecklistConfig,
  type ConverterConfig,
  type FormulaConfig,
  type ScorecardConfig,
  type TemplateConfig,
  type TextUtilityConfig,
  type UniversalToolSpec,
} from "@/lib/universalEngine";
import {
  buildConverterPresets,
  buildFormulaPresets,
  parseConverterQuery,
  parseFormulaQuery,
  serializeConverterQuery,
  serializeFormulaQuery,
} from "@/lib/universalQuerySync";

function subscribeLocationSearch(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getLocationSearch(): string {
  if (typeof window === "undefined") return "";
  return window.location.search;
}

function syncUrlQuery(nextSearch: string) {
  if (typeof window === "undefined") return;
  try {
    const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  } catch {
    // Ignore history API errors in restricted environments
  }
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function FormulaView({
  spec,
  config,
}: {
  spec: UniversalToolSpec;
  config: FormulaConfig;
}) {
  const { showToast } = useToast();
  const urlSearch = useSyncExternalStore(
    subscribeLocationSearch,
    getLocationSearch,
    () => ""
  );

  const initialValues = useMemo(() => {
    const map: Record<string, number> = {};
    for (const field of config.fields) {
      map[field.id] = field.defaultValue;
    }
    return map;
  }, [config.fields]);

  const urlValues = useMemo(
    () => parseFormulaQuery(urlSearch, config),
    [urlSearch, config]
  );

  const presets = useMemo(() => buildFormulaPresets(config), [config]);

  const [userValues, setUserValues] = useState<Record<string, number> | null>(
    null
  );
  const values = userValues ?? urlValues;

  const updateValues = (next: Record<string, number>) => {
    setUserValues(next);
    syncUrlQuery(serializeFormulaQuery(next, config));
  };

  const outputs = useMemo(
    () => evaluateFormula(config, values),
    [config, values]
  );

  const handleShareLink = async () => {
    if (typeof window === "undefined") return;
    try {
      syncUrlQuery(serializeFormulaQuery(values, config));
      await navigator.clipboard.writeText(window.location.href);
      showToast("คัดลอกลิงก์พร้อมค่าที่กรอกแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกลิงก์ได้", "warning");
    }
  };

  const handleCopy = async () => {
    const lines = [
      spec.name,
      ...config.fields.map(
        (f) => `- ${f.label}: ${formatNumber(values[f.id] ?? f.defaultValue, 2)} ${f.unit ?? ""}`.trim()
      ),
      "",
      "ผลลัพธ์:",
      ...outputs.map((o) => `- ${o.label}: ${o.value}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกสรุปผลการคำนวณแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกข้อความได้", "warning");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs Panel */}
      <div className="min-w-0 lg:col-span-6 space-y-5">
        <div className="liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#1E293B] flex items-center gap-2">
              <Sliders className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
              กรอกค่าสำหรับคำนวณ
            </h2>
            <button
              type="button"
              onClick={() => {
                updateValues(initialValues);
                showToast("รีเซ็ตค่าเริ่มต้นแล้ว", "info");
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              รีเซ็ต
            </button>
          </div>

          {/* 1-Click Quick Presets */}
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600">
              <Zap className="h-3.5 w-3.5 text-[#D97706]" strokeWidth={1.75} />
              ตัวอย่าง 1 คลิก:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    updateValues(preset.values);
                    showToast(`ใช้ค่าตัวอย่าง "${preset.label}" แล้ว`, "info");
                  }}
                  className="min-h-[36px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:bg-[#F0FDFA] hover:text-[#0F766E] transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {config.fields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor={`field-${field.id}`}
                    className="text-sm font-semibold text-[#1E293B]"
                  >
                    {field.label}
                  </label>
                  {field.weight !== undefined && (
                    <span className="rounded-lg bg-[#F0FDFA] border border-[#99F6E4] px-2 py-0.5 text-[11px] font-semibold text-[#0F766E] tabular-nums">
                      น้ำหนัก {field.weight}%
                    </span>
                  )}
                </div>
                <div className="relative flex items-center">
                  <input
                    id={`field-${field.id}`}
                    type="number"
                    inputMode="decimal"
                    step={field.step ?? "any"}
                    min={field.min}
                    max={field.max}
                    value={Number.isFinite(values[field.id]) ? values[field.id] : ""}
                    onChange={(e) => {
                      const rawStr = e.target.value;
                      if (rawStr === "") {
                        const next = { ...values, [field.id]: Number.NaN };
                        setUserValues(next);
                        return;
                      }
                      const parsed = Number(rawStr);
                      const next = {
                        ...values,
                        [field.id]: Number.isFinite(parsed) ? parsed : 0,
                      };
                      updateValues(next);
                    }}
                    className="w-full min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 pr-24 text-base font-semibold text-[#1E293B] tabular-nums focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                  />
                  {field.unit && (
                    <span className="pointer-events-none absolute right-3.5 text-xs font-semibold text-slate-500">
                      {field.unit}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              สูตรและหลักการคำนวณ
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {config.formulaText}
            </p>
          </div>
        </div>
      </div>

      {/* Results Panel */}
      <div className="min-w-0 lg:col-span-6 space-y-4">
        {outputs.map((item, idx) =>
          item.highlight ? (
            <div
              key={`${item.label}-${idx}`}
              className="rounded-2xl border border-[#0F766E]/20 bg-gradient-to-br from-[#0F766E] to-[#115E59] p-6 text-white shadow-lg"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#99F6E4]">
                {item.label}
              </p>
              <p className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums leading-tight">
                {item.value}
              </p>
              {item.subtext && (
                <p className="mt-2 text-xs text-[#CCFBF1] leading-relaxed">
                  {item.subtext}
                </p>
              )}
            </div>
          ) : (
            <div
              key={`${item.label}-${idx}`}
              className="liquid-glass-card rounded-2xl p-5 flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {item.label}
                </p>
                {item.subtext && (
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {item.subtext}
                  </p>
                )}
              </div>
              <p className="text-lg sm:text-xl font-bold text-[#1E293B] tabular-nums text-right">
                {item.value}
              </p>
            </div>
          )
        )}

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
          >
            <Copy className="h-4 w-4" strokeWidth={1.75} />
            คัดลอกสรุปผลลัพธ์
          </button>
          <button
            type="button"
            onClick={handleShareLink}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-sm font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
          >
            <Share2 className="h-4 w-4" strokeWidth={1.75} />
            แชร์ลิงก์ค่านี้
          </button>
        </div>
      </div>
    </div>
  );
}

function ConverterView({
  spec,
  config,
}: {
  spec: UniversalToolSpec;
  config: ConverterConfig;
}) {
  const { showToast } = useToast();
  const urlSearch = useSyncExternalStore(
    subscribeLocationSearch,
    getLocationSearch,
    () => ""
  );
  const urlState = useMemo(
    () => parseConverterQuery(urlSearch, config),
    [urlSearch, config]
  );
  const presets = useMemo(() => buildConverterPresets(config), [config]);

  const [userState, setUserState] = useState<{
    value: number;
    fromId: string;
    toId: string;
  } | null>(null);

  const activeState = userState ?? urlState;
  const rawValue = activeState.value;
  const fromId = activeState.fromId;
  const toId = activeState.toId;

  const updateConverter = (next: {
    value: number;
    fromId: string;
    toId: string;
  }) => {
    setUserState(next);
    syncUrlQuery(
      serializeConverterQuery(next.value, next.fromId, next.toId, config)
    );
  };

  const result = useMemo(
    () => convertUnitValue(config, rawValue, fromId, toId),
    [config, rawValue, fromId, toId]
  );

  const fromUnit = config.units.find((u) => u.id === fromId) ?? config.units[0];
  const toUnit = config.units.find((u) => u.id === toId) ?? config.units[1] ?? config.units[0];

  const handleSwap = () => {
    updateConverter({ value: rawValue, fromId: toId, toId: fromId });
  };

  const handleCopy = async () => {
    const text = `${spec.name}: ${formatNumber(rawValue, 4)} ${fromUnit.label} = ${formatNumber(result, 4)} ${toUnit.label}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลการแปลงหน่วยแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <div className="space-y-6">
      <div className="liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-5">
        {/* 1-Click Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 mr-1">
            <Zap className="h-3.5 w-3.5 text-[#D97706]" strokeWidth={1.75} />
            ค่าตัวอย่าง:
          </span>
          {presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                updateConverter({ value: preset.value, fromId, toId })
              }
              className="min-h-[36px] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#99F6E4] hover:bg-[#F0FDFA] hover:text-[#0F766E] transition-colors cursor-pointer tabular-nums"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-12 items-end">
          <div className="md:col-span-4 space-y-1.5">
            <label
              htmlFor="conv-input"
              className="text-sm font-semibold text-[#1E293B]"
            >
              ค่าที่ต้องการแปลง
            </label>
            <input
              id="conv-input"
              type="number"
              inputMode="decimal"
              step="any"
              value={Number.isFinite(rawValue) ? rawValue : ""}
              onChange={(e) => {
                const rawStr = e.target.value;
                if (rawStr === "") {
                  setUserState({ value: Number.NaN, fromId, toId });
                  return;
                }
                const parsed = Number(rawStr);
                updateConverter({
                  value: Number.isFinite(parsed) ? parsed : 0,
                  fromId,
                  toId,
                });
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-base font-bold text-[#1E293B] tabular-nums focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
            />
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label
              htmlFor="conv-from"
              className="text-sm font-semibold text-[#1E293B]"
            >
              จากหน่วย
            </label>
            <select
              id="conv-from"
              value={fromId}
              onChange={(e) =>
                updateConverter({ value: rawValue, fromId: e.target.value, toId })
              }
              className="w-full min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none"
            >
              {config.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              aria-label="สลับหน่วยต้นทางและปลายทาง"
              className="inline-flex min-h-[44px] w-full md:w-auto items-center justify-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-2.5 text-xs font-bold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="h-4 w-4" strokeWidth={1.75} />
              สลับหน่วย
            </button>
          </div>

          <div className="md:col-span-3 space-y-1.5">
            <label
              htmlFor="conv-to"
              className="text-sm font-semibold text-[#1E293B]"
            >
              เป็นหน่วย
            </label>
            <select
              id="conv-to"
              value={toId}
              onChange={(e) =>
                updateConverter({ value: rawValue, fromId, toId: e.target.value })
              }
              className="w-full min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm font-semibold text-[#1E293B] focus:border-[#0F766E] focus:outline-none"
            >
              {config.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Highlight Result */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#115E59] p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#99F6E4]">
              {formatNumber(rawValue, 4)} {fromUnit.label} เท่ากับ
            </p>
            <p className="mt-1.5 text-3xl sm:text-4xl font-extrabold tabular-nums">
              {formatNumber(result, 4)}{" "}
              <span className="text-lg font-semibold text-[#CCFBF1]">
                {toUnit.label}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white/15 border border-white/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/25 transition-colors cursor-pointer shrink-0"
          >
            <Copy className="h-4 w-4" strokeWidth={1.75} />
            คัดลอกผลลัพธ์
          </button>
        </div>
      </div>

      {/* All Units Comparison Table */}
      <div className="liquid-glass-card rounded-2xl p-5 sm:p-6">
        <h2 className="text-sm font-bold text-[#1E293B] mb-3">
          ตารางเทียบทุกหน่วยที่เกี่ยวข้อง ({config.units.length} หน่วย)
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {config.units.map((u) => {
            const val = convertUnitValue(config, rawValue, fromId, u.id);
            const active = u.id === toId;
            return (
              <div
                key={u.id}
                className={`rounded-xl border p-3.5 flex items-center justify-between gap-2 ${
                  active
                    ? "border-[#0F766E] bg-[#F0FDFA]"
                    : "border-[#E2E8F0] bg-white"
                }`}
              >
                <span className="text-xs font-semibold text-slate-600 truncate">
                  {u.label}
                </span>
                <span className="text-sm font-bold text-[#1E293B] tabular-nums shrink-0">
                  {formatNumber(val, 4)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function TemplateView({ config }: { config: TemplateConfig }) {
  const { showToast } = useToast();
  const initialValues = useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of config.fields) {
      map[f.id] = f.defaultValue;
    }
    return map;
  }, [config.fields]);

  const [values, setValues] = useState<Record<string, string>>(initialValues);

  const rendered = useMemo(
    () => renderTemplateBody(config.templateBody, values),
    [config.templateBody, values]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rendered);
      showToast("คัดลอกข้อความต้นฉบับแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-5 space-y-4">
        <div className="liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#1E293B] flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
              กรอกข้อมูลลงแบบฟอร์ม
            </h2>
            <button
              type="button"
              onClick={() => {
                setValues(initialValues);
                showToast("คืนค่าข้อความตัวอย่างแล้ว", "info");
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              ตัวอย่าง
            </button>
          </div>

          <div className="space-y-3.5">
            {config.fields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <label
                  htmlFor={`tpl-${field.id}`}
                  className="text-xs font-bold text-[#1E293B]"
                >
                  {field.label}
                </label>
                {field.multiline ? (
                  <textarea
                    id={`tpl-${field.id}`}
                    rows={3}
                    placeholder={field.placeholder}
                    value={values[field.id] ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] leading-relaxed focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                  />
                ) : (
                  <input
                    id={`tpl-${field.id}`}
                    type="text"
                    placeholder={field.placeholder}
                    value={values[field.id] ?? ""}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, [field.id]: e.target.value }))
                    }
                    className="w-full min-h-[44px] rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7 space-y-4">
        <div className="keep-light rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-8 shadow-sm">
          <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              ตัวอย่างเอกสารพร้อมใช้งาน
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                คัดลอกทั้งหมด
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadTextFile(`${config.fileNamePrefix}.txt`, rendered);
                  showToast("ดาวน์โหลดไฟล์ .txt แล้ว", "success");
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                ดาวน์โหลด .txt
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
                พิมพ์ / PDF
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap break-words font-sans text-sm sm:text-[15px] leading-[1.85] text-[#1E293B]">
            {rendered}
          </pre>
        </div>
      </div>
    </div>
  );
}

const checklistListeners = new Set<() => void>();

function subscribeChecklistStore(callback: () => void) {
  checklistListeners.add(callback);
  const onStorage = () => callback();
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    checklistListeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function notifyChecklistStore() {
  checklistListeners.forEach((cb) => cb());
}

function ChecklistView({
  spec,
  config,
}: {
  spec: UniversalToolSpec;
  config: ChecklistConfig;
}) {
  const { showToast } = useToast();
  const storageKey = `krobprom_chk_${spec.slug}`;

  const allKeys = useMemo(() => {
    const keys: string[] = [];
    config.groups.forEach((g, gi) => {
      g.items.forEach((_, ii) => keys.push(`${gi}-${ii}`));
    });
    return keys;
  }, [config.groups]);

  const rawSaved = useSyncExternalStore(
    subscribeChecklistStore,
    () => {
      try {
        return window.localStorage.getItem(storageKey) ?? "{}";
      } catch {
        return "{}";
      }
    },
    () => "{}"
  );

  const checkedMap = useMemo<Record<string, boolean>>(() => {
    try {
      const parsed = JSON.parse(rawSaved) as Record<string, boolean>;
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }, [rawSaved]);

  const persist = (next: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      notifyChecklistStore();
    } catch {
      // ignore storage quota errors
    }
  };

  const toggleItem = (key: string) => {
    persist({ ...checkedMap, [key]: !checkedMap[key] });
  };

  const doneCount = allKeys.filter((k) => checkedMap[k]).length;
  const totalCount = allKeys.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const handleCopyRemaining = async () => {
    const lines: string[] = [`${spec.name} (${doneCount}/${totalCount} รายการ)`];
    config.groups.forEach((g, gi) => {
      lines.push(`\n[${g.title}]`);
      g.items.forEach((item, ii) => {
        const done = checkedMap[`${gi}-${ii}`];
        lines.push(`${done ? "[x]" : "[ ]"} ${item}`);
      });
    });
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("คัดลอกเช็กลิสต์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <div className="space-y-6">
      <div className="liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-slate-500">
              ความคืบหน้า (บันทึกในเครื่องอัตโนมัติ)
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#0F766E] tabular-nums">
              {doneCount} / {totalCount} รายการ ({pct}%)
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                const next: Record<string, boolean> = {};
                allKeys.forEach((k) => (next[k] = true));
                persist(next);
                showToast("ติ๊กครบทุกรายการแล้ว", "success");
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors cursor-pointer"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2} />
              ติ๊กทั้งหมด
            </button>
            <button
              type="button"
              onClick={() => {
                persist({});
                showToast("ล้างการติ๊กทั้งหมดแล้ว", "info");
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              ล้างทั้งหมด
            </button>
            <button
              type="button"
              onClick={handleCopyRemaining}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
              คัดลอกเช็กลิสต์
            </button>
          </div>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {config.groups.map((group, gi) => (
          <div
            key={group.title}
            className="liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-3"
          >
            <h2 className="text-base font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-2.5">
              {group.title}
            </h2>
            <div className="space-y-2">
              {group.items.map((item, ii) => {
                const key = `${gi}-${ii}`;
                const checked = Boolean(checkedMap[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleItem(key)}
                    className={`flex min-h-[44px] w-full items-start gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      checked
                        ? "border-[#99F6E4] bg-[#F0FDFA]/80 text-slate-500"
                        : "border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#99F6E4]"
                    }`}
                  >
                    {checked ? (
                      <CheckSquare
                        className="h-5 w-5 shrink-0 text-[#0F766E] mt-0.5"
                        strokeWidth={2}
                      />
                    ) : (
                      <Square
                        className="h-5 w-5 shrink-0 text-slate-300 mt-0.5"
                        strokeWidth={1.75}
                      />
                    )}
                    <span
                      className={`text-sm leading-relaxed ${
                        checked ? "line-through" : "font-medium"
                      }`}
                    >
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScorecardView({
  spec,
  config,
}: {
  spec: UniversalToolSpec;
  config: ScorecardConfig;
}) {
  const { showToast } = useToast();
  const initialScores = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of config.criteria) {
      map[c.id] = 3;
    }
    return map;
  }, [config.criteria]);

  const [scores, setScores] = useState<Record<string, number>>(initialScores);
  const result = useMemo(
    () => evaluateScorecard(config, scores),
    [config, scores]
  );

  const badgeStyle =
    result.level === "high"
      ? "bg-[#F0FDFA] border-[#99F6E4] text-[#0F766E]"
      : result.level === "mid"
        ? "bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]"
        : "bg-rose-50 border-rose-200 text-rose-700";

  const levelLabel =
    result.level === "high"
      ? "เกณฑ์ดีมาก / พร้อมลุย"
      : result.level === "mid"
        ? "เกณฑ์ปานกลาง / ควรปรับบางจุด"
        : "เกณฑ์ต่ำ / ควรวางแผนเพิ่มก่อน";

  const handleCopy = async () => {
    const text = [
      `${spec.name}: ${formatNumber(result.pct, 1)}% (${levelLabel})`,
      ...config.criteria.map((c) => `- ${c.label}: ${scores[c.id] ?? 3}/5`),
      `คำแนะนำ: ${result.advice}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกผลประเมินแล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7 space-y-3.5">
        {config.criteria.map((c) => {
          const val = scores[c.id] ?? 3;
          return (
            <div
              key={c.id}
              className="liquid-glass-card rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#1E293B] leading-relaxed">
                    {c.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{c.hint}</p>
                </div>
                <span className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums shrink-0">
                  น้ำหนัก {c.weight}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() =>
                      setScores((prev) => ({ ...prev, [c.id]: n }))
                    }
                    className={`min-h-[44px] rounded-xl border text-sm font-bold tabular-nums transition-all cursor-pointer ${
                      val === n
                        ? "border-[#0F766E] bg-[#0F766E] text-white shadow-sm"
                        : "border-[#E2E8F0] bg-white text-slate-600 hover:border-[#99F6E4] hover:text-[#0F766E]"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="min-w-0 lg:col-span-5 space-y-4">
        <div className="liquid-glass-card rounded-2xl p-6 space-y-4 sticky top-24">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              คะแนนประเมินรวม
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${badgeStyle}`}
            >
              {levelLabel}
            </span>
          </div>

          <p className="text-4xl sm:text-5xl font-extrabold text-[#1E293B] tabular-nums">
            {formatNumber(result.pct, 1)}%
          </p>

          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, result.pct))}%` }}
            />
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="text-xs font-bold text-[#0F766E] flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
              ข้อแนะนำเบื้องต้น
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B]">
              {result.advice}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              <Copy className="h-4 w-4" strokeWidth={1.75} />
              คัดลอกผลประเมิน
            </button>
            <button
              type="button"
              onClick={() => {
                setScores(initialScores);
                showToast("รีเซ็ตคะแนนเป็นค่ากลางแล้ว", "info");
              }}
              aria-label="รีเซ็ตคะแนน"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-slate-600 hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TextUtilityView({
  spec,
  config,
}: {
  spec: UniversalToolSpec;
  config: TextUtilityConfig;
}) {
  const { showToast } = useToast();
  const [input, setInput] = useState<string>(config.sampleInput);

  const output = useMemo(
    () => runTextUtility(config.mode, input),
    [config.mode, input]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      showToast("คัดลอกผลลัพธ์แล้ว", "success");
    } catch {
      showToast("ไม่สามารถคัดลอกได้", "warning");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="min-w-0 liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="text-util-input"
            className="text-sm font-bold text-[#1E293B]"
          >
            {config.inputLabel}
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setInput(config.sampleInput)}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3 text-xs font-semibold text-[#0F766E] hover:bg-[#0F766E] hover:text-white transition-colors cursor-pointer"
            >
              ใส่ตัวอย่าง
            </button>
            <button
              type="button"
              onClick={() => setInput("")}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-slate-600 hover:border-slate-400 transition-colors cursor-pointer"
            >
              ล้างข้อความ
            </button>
          </div>
        </div>
        <textarea
          id="text-util-input"
          rows={11}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={config.inputPlaceholder}
          className="w-full rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm leading-relaxed text-[#1E293B] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#99F6E4]"
        />
      </div>

      <div className="min-w-0 liquid-glass-card rounded-2xl p-5 sm:p-6 space-y-3.5 flex flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#0F766E]">
            {config.outputLabel}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
              คัดลอก
            </button>
            <button
              type="button"
              onClick={() => {
                downloadTextFile(`${spec.slug}.txt`, output);
                showToast("ดาวน์โหลดไฟล์ .txt แล้ว", "success");
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#0F766E] hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              .txt
            </button>
          </div>
        </div>
        <pre className="flex-1 min-h-[260px] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 font-sans text-sm leading-relaxed text-[#1E293B]">
          {output}
        </pre>
      </div>
    </div>
  );
}

const HOW_TO_GUIDE: Record<
  UniversalToolSpec["config"]["kind"],
  { tip: string; steps: [string, string, string] }
> = {
  formula: {
    tip: "ทุกตัวเลขคำนวณสดในเบราว์เซอร์และซิงก์ลงลิงก์ URL อัตโนมัติ สามารถกดปุ่มแชร์เพื่อส่งผลลัพธ์ให้เพื่อนหรือทีมเปิดดูค่าเดียวกันได้ทันที",
    steps: [
      "กรอกตัวเลขตามจริงในแต่ละช่อง หรือกดปุ่ม \"ตัวอย่าง 1 คลิก\" เพื่อจำลองสถานการณ์เริ่มต้น-มาตรฐาน-ระดับสูง",
      "ตรวจสอบผลลัพธ์หลัก ค่าประกอบ และสูตรอ้างอิงที่อัปเดตให้แบบเรียลไทม์ฝั่งขวา",
      "กด \"คัดลอกสรุปผลลัพธ์\" เพื่อวางลงรายงาน/แชท หรือกด \"แชร์ลิงก์ค่านี้\" เพื่อส่งต่อพร้อมตัวเลขที่กรอก",
    ],
  },
  converter: {
    tip: "ระบบแสดงตารางเปรียบเทียบทุกหน่วยพร้อมกันในหน้าเดียว และซิงก์ค่ากับหน่วยที่เลือกลงในลิงก์ URL เพื่อให้แชร์ต่อได้ทันที",
    steps: [
      "พิมพ์ตัวเลขที่ต้องการแปลง หรือเลือกค่าตัวอย่าง 1 คลิกด้านบน",
      "เลือกหน่วยต้นทาง-ปลายทาง หรือกดปุ่ม \"สลับหน่วย\" เพื่อแปลงย้อนกลับทันที",
      "ดูผลลัพธ์พร้อมตารางเทียบทุกหน่วยด้านล่าง แล้วกดคัดลอกหรือแชร์ลิงก์ไปใช้งานต่อ",
    ],
  },
  template: {
    tip: "เอกสารทั้งหมดถูกสร้างขึ้นในเครื่องของคุณ 100% ไม่มีการส่งข้อความหรือชื่อส่วนตัวขึ้นเซิร์ฟเวอร์",
    steps: [
      "กรอกข้อมูลสำคัญลงในช่องแบบฟอร์มด้านซ้าย (ข้อความจะอัปเดตลงร่างเอกสารทันที)",
      "ตรวจสอบความถูกต้องของเนื้อหา รูปแบบ และคำลงท้ายในหน้าต่างตัวอย่างด้านขวา",
      "กดคัดลอกข้อความ ดาวน์โหลดเป็นไฟล์ .txt หรือสั่งพิมพ์/บันทึกเป็น PDF เพื่อนำไปใช้งาน",
    ],
  },
  checklist: {
    tip: "สถานะการติ๊กทั้งหมดถูกบันทึกไว้ในเบราว์เซอร์เครื่องของคุณโดยอัตโนมัติ เปิดกลับมาเช็กต่อได้ทุกเมื่อ",
    steps: [
      "ไล่ตรวจสอบรายการทีละหมวด แล้วกดติ๊กเลือกสถานะ \"ผ่าน\" หรือ \"ต้องแก้ไข\" ตามสภาพจริง",
      "ติดตามความคืบหน้าจากแถบเปอร์เซ็นต์และตัวเลขสรุปด้านบนแบบเรียลไทม์",
      "เมื่อตรวจครบแล้ว กดคัดลอกรายงานสรุปเพื่อส่งต่อให้ทีม เจ้าหน้าที่ หรือเก็บเป็นหลักฐาน",
    ],
  },
  scorecard: {
    tip: "ปรับคะแนนในแต่ละเกณฑ์ได้อิสระเพื่อจำลองคะแนนรวมและรับคำแนะนำที่เหมาะกับระดับคะแนนของคุณ",
    steps: [
      "เลื่อนแถบคะแนนหรือกรอกระดับคะแนนในแต่ละหัวข้อประเมินตามความเป็นจริง",
      "ตรวจสอบคะแนนรวม เปอร์เซ็นต์ และระดับเกณฑ์ที่ระบบประเมินให้ด้านขวา",
      "อ่านคำแนะนำตามระดับคะแนน แล้วกดคัดลอกสรุปผลไปใช้ประกอบการตัดสินใจหรือวางแผนต่อ",
    ],
  },
  "text-utility": {
    tip: "เหมาะสำหรับจัดการข้อความอย่างรวดเร็วในเบราว์เซอร์ ไม่จำกัดจำนวนครั้งและไม่เก็บข้อความไว้บนเซิร์ฟเวอร์",
    steps: [
      "วางหรือพิมพ์ข้อความต้นฉบับลงในช่องด้านซ้าย (หรือใช้ข้อความตัวอย่างที่มีให้)",
      "ตรวจสอบผลลัพธ์ที่ประมวลผลให้อัตโนมัติในกล่องด้านขวาแบบเรียลไทม์",
      "กด \"คัดลอก\" หรือดาวน์โหลดเป็นไฟล์ .txt เพื่อนำไปใช้งานต่อได้ทันที",
    ],
  },
};

export function UniversalToolClient({ spec }: { spec: UniversalToolSpec }) {
  const categoryLabel = `${getCategoryLabel(spec.category)} • ${
    spec.audience === "student" ? "วัยเรียน" : "วัยทำงาน"
  }`;
  const guide = HOW_TO_GUIDE[spec.config.kind];

  return (
    <ToolShell
      categoryLabel={categoryLabel}
      title={spec.name}
      description={spec.description}
      clientSideNote
      disclaimer={spec.disclaimer}
    >
      {spec.config.kind === "formula" && (
        <FormulaView key={spec.slug} spec={spec} config={spec.config} />
      )}
      {spec.config.kind === "converter" && (
        <ConverterView key={spec.slug} spec={spec} config={spec.config} />
      )}
      {spec.config.kind === "template" && (
        <TemplateView key={spec.slug} config={spec.config} />
      )}
      {spec.config.kind === "checklist" && (
        <ChecklistView key={spec.slug} spec={spec} config={spec.config} />
      )}
      {spec.config.kind === "scorecard" && (
        <ScorecardView key={spec.slug} spec={spec} config={spec.config} />
      )}
      {spec.config.kind === "text-utility" && (
        <TextUtilityView key={spec.slug} spec={spec} config={spec.config} />
      )}

      {/* How-to 3 Steps SEO & UX Guide */}
      <section
        aria-labelledby="universal-howto-heading"
        className="no-print liquid-glass-card mt-8 rounded-3xl p-5 sm:p-7 space-y-4"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]">
            <BookOpen className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div>
            <h2
              id="universal-howto-heading"
              className="text-base sm:text-lg font-bold text-[#1E293B] leading-relaxed"
            >
              วิธีใช้งาน{spec.shortName}ใน 3 ขั้นตอน
            </h2>
            <p className="text-xs text-slate-600">{guide.tip}</p>
          </div>
        </div>

        <ol className="grid gap-3 sm:grid-cols-3">
          {guide.steps.map((stepText, idx) => (
            <li
              key={stepText}
              className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-2"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F766E] text-xs font-extrabold text-white tabular-nums">
                {idx + 1}
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                {stepText}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </ToolShell>
  );
}

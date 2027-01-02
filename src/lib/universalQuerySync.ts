import type { ConverterConfig, FormulaConfig, FormulaField } from "./universalEngine";

export interface FormulaPreset {
  id: "low" | "default" | "high";
  label: string;
  values: Record<string, number>;
}

export interface ConverterPreset {
  id: string;
  label: string;
  value: number;
}

function clampFieldValue(field: FormulaField, val: number): number {
  let next = val;
  if (field.min !== undefined && next < field.min) next = field.min;
  if (field.max !== undefined && next > field.max) next = field.max;
  return next;
}

function roundNice(value: number, step?: number): number {
  if (!Number.isFinite(value)) return 0;
  if (step && step > 0) {
    const decimals = step < 1 ? Math.min(4, String(step).split(".")[1]?.length ?? 2) : 0;
    const rounded = Math.round(value / step) * step;
    return Number(rounded.toFixed(decimals));
  }
  const abs = Math.abs(value);
  if (abs >= 1000) return Math.round(value / 100) * 100;
  if (abs >= 100) return Math.round(value / 10) * 10;
  if (abs >= 10) return Math.round(value);
  return Number(value.toFixed(2));
}

/**
 * Generates 3 practical 1-click presets (เริ่มต้น / มาตรฐาน / ระดับสูง)
 * derived safely from each field's defaultValue, min, max, and step.
 */
export function buildFormulaPresets(config: FormulaConfig): FormulaPreset[] {
  const lowValues: Record<string, number> = {};
  const defaultValues: Record<string, number> = {};
  const highValues: Record<string, number> = {};

  for (const field of config.fields) {
    const base = field.defaultValue;
    defaultValues[field.id] = base;

    const rawLow =
      base === 0
        ? field.min !== undefined
          ? field.min
          : 0
        : roundNice(base * 0.6, field.step);
    const rawHigh =
      base === 0
        ? field.max !== undefined
          ? roundNice(field.max * 0.5, field.step)
          : 10
        : roundNice(base * 1.5, field.step);

    lowValues[field.id] = clampFieldValue(field, rawLow);
    highValues[field.id] = clampFieldValue(field, rawHigh);
  }

  return [
    { id: "low", label: "ระดับเริ่มต้น / ประหยัด", values: lowValues },
    { id: "default", label: "ระดับมาตรฐาน (ค่าเริ่มต้น)", values: defaultValues },
    { id: "high", label: "ระดับสูง / เข้มข้น", values: highValues },
  ];
}

/**
 * Generates 3 practical 1-click presets for unit converters.
 */
export function buildConverterPresets(config: ConverterConfig): ConverterPreset[] {
  const base = Number.isFinite(config.defaultValue) && config.defaultValue !== 0
    ? config.defaultValue
    : 1;
  const low = roundNice(base * 0.5);
  const high = roundNice(base * 10);

  return [
    { id: "low", label: `เริ่มต้น (${low})`, value: low },
    { id: "default", label: `มาตรฐาน (${base})`, value: base },
    { id: "high", label: `ระดับสูง (${high})`, value: high },
  ];
}

/**
 * Safely parses formula input values from URL search string (`?f_<id>=...`).
 * Invalid, non-finite, or out-of-range values are clamped or fall back to defaults.
 */
export function parseFormulaQuery(
  search: string,
  config: FormulaConfig
): Record<string, number> {
  const result: Record<string, number> = {};
  for (const field of config.fields) {
    result[field.id] = field.defaultValue;
  }

  if (!search) return result;

  try {
    const params = new URLSearchParams(search);
    for (const field of config.fields) {
      const raw = params.get(`f_${field.id}`);
      if (raw === null || raw.trim() === "" || raw.length > 32) continue;
      const num = Number(raw);
      if (!Number.isFinite(num)) continue;
      result[field.id] = clampFieldValue(field, num);
    }
  } catch {
    return result;
  }

  return result;
}

/**
 * Serializes formula values to a compact query string (omitting unchanged defaults).
 */
export function serializeFormulaQuery(
  values: Record<string, number>,
  config: FormulaConfig
): string {
  const params = new URLSearchParams();
  for (const field of config.fields) {
    const val = values[field.id];
    if (!Number.isFinite(val)) continue;
    if (Math.abs(val - field.defaultValue) < 1e-9) continue;
    params.set(`f_${field.id}`, String(val));
  }
  const str = params.toString();
  return str ? `?${str}` : "";
}

/**
 * Safely parses converter values (`?v=...&from=...&to=...`) against unit allowlist.
 */
export function parseConverterQuery(
  search: string,
  config: ConverterConfig
): { value: number; fromId: string; toId: string } {
  let value = config.defaultValue;
  let fromId = config.defaultFrom;
  let toId = config.defaultTo;

  if (!search) return { value, fromId, toId };

  try {
    const params = new URLSearchParams(search);
    const allowedUnits = new Set(config.units.map((u) => u.id));

    const rawV = params.get("v");
    if (rawV !== null && rawV.trim() !== "" && rawV.length <= 32) {
      const num = Number(rawV);
      if (Number.isFinite(num) && Math.abs(num) <= 1e15) {
        value = num;
      }
    }

    const rawFrom = params.get("from");
    if (rawFrom && allowedUnits.has(rawFrom)) {
      fromId = rawFrom;
    }

    const rawTo = params.get("to");
    if (rawTo && allowedUnits.has(rawTo)) {
      toId = rawTo;
    }
  } catch {
    return { value: config.defaultValue, fromId: config.defaultFrom, toId: config.defaultTo };
  }

  return { value, fromId, toId };
}

/**
 * Serializes converter state to query string (omitting unchanged defaults).
 */
export function serializeConverterQuery(
  value: number,
  fromId: string,
  toId: string,
  config: ConverterConfig
): string {
  const params = new URLSearchParams();
  if (Number.isFinite(value) && Math.abs(value - config.defaultValue) >= 1e-9) {
    params.set("v", String(value));
  }
  if (fromId !== config.defaultFrom) {
    params.set("from", fromId);
  }
  if (toId !== config.defaultTo) {
    params.set("to", toId);
  }
  const str = params.toString();
  return str ? `?${str}` : "";
}

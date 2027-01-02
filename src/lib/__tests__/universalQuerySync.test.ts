import { describe, expect, it } from "vitest";
import type { ConverterConfig, FormulaConfig } from "@/lib/universalEngine";
import {
  buildConverterPresets,
  buildFormulaPresets,
  parseConverterQuery,
  parseFormulaQuery,
  serializeConverterQuery,
  serializeFormulaQuery,
} from "@/lib/universalQuerySync";

const SAMPLE_FORMULA: FormulaConfig = {
  kind: "formula",
  kernel: "tax_split",
  formulaText: "net = gross - pvd - tax",
  resultLabel: "เงินเดือนรับสุทธิ",
  resultUnit: "บาท/เดือน",
  fields: [
    { id: "a", label: "เงินเดือน", unit: "บาท", defaultValue: 35000, min: 0, max: 1000000 },
    { id: "b", label: "PVD", unit: "%", defaultValue: 5, min: 0, max: 15, step: 0.5 },
    { id: "c", label: "ภาษี+ประกันสังคม", unit: "บาท", defaultValue: 1500, min: 0 },
  ],
};

const SAMPLE_CONVERTER: ConverterConfig = {
  kind: "converter",
  defaultValue: 10,
  defaultFrom: "km",
  defaultTo: "m",
  units: [
    { id: "m", label: "เมตร (m)", factor: 1 },
    { id: "km", label: "กิโลเมตร (km)", factor: 1000 },
    { id: "cm", label: "เซนติเมตร (cm)", factor: 0.01 },
  ],
};

describe("universalQuerySync", () => {
  it("builds 3 bounded formula presets", () => {
    const presets = buildFormulaPresets(SAMPLE_FORMULA);
    expect(presets).toHaveLength(3);
    expect(presets[1].values).toEqual({ a: 35000, b: 5, c: 1500 });
    expect(presets[0].values.a).toBeLessThan(35000);
    expect(presets[2].values.a).toBeGreaterThan(35000);
    expect(presets[2].values.b).toBeLessThanOrEqual(15);
  });

  it("parses, clamps, and sanitizes formula query params safely", () => {
    const parsed = parseFormulaQuery(
      "?f_a=50000&f_b=99&f_c=-200",
      SAMPLE_FORMULA
    );
    expect(parsed).toEqual({ a: 50000, b: 15, c: 0 });

    const malicious = parseFormulaQuery(
      "?f_a=NaN&f_b=Infinity&f_c=<script>alert(1)</script>",
      SAMPLE_FORMULA
    );
    expect(malicious).toEqual({ a: 35000, b: 5, c: 1500 });
  });

  it("serializes only non-default formula values", () => {
    expect(
      serializeFormulaQuery({ a: 35000, b: 5, c: 1500 }, SAMPLE_FORMULA)
    ).toBe("");
    expect(
      serializeFormulaQuery({ a: 50000, b: 5, c: 2000 }, SAMPLE_FORMULA)
    ).toBe("?f_a=50000&f_c=2000");
  });

  it("builds converter presets and validates unit allowlist on query parse", () => {
    const presets = buildConverterPresets(SAMPLE_CONVERTER);
    expect(presets).toHaveLength(3);
    expect(presets[1].value).toBe(10);

    const parsed = parseConverterQuery(
      "?v=25.5&from=cm&to=km",
      SAMPLE_CONVERTER
    );
    expect(parsed).toEqual({ value: 25.5, fromId: "cm", toId: "km" });

    const invalid = parseConverterQuery(
      "?v=notanumber&from=evil_unit&to=__proto__",
      SAMPLE_CONVERTER
    );
    expect(invalid).toEqual({ value: 10, fromId: "km", toId: "m" });

    expect(serializeConverterQuery(10, "km", "m", SAMPLE_CONVERTER)).toBe("");
    expect(serializeConverterQuery(42, "m", "cm", SAMPLE_CONVERTER)).toBe(
      "?v=42&from=m&to=cm"
    );
  });
});

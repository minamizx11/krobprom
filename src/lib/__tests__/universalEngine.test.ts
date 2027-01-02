import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TOOLS } from "@/data/tools";
import {
  STUDENT_TOOLS,
  UNIVERSAL_SLUGS_SET,
  UNIVERSAL_TOOLS,
  WORK_TOOLS,
  getUniversalToolBySlug,
} from "@/data/catalog1000";
import {
  convertUnitValue,
  evaluateFormula,
  evaluateScorecard,
  renderTemplateBody,
  runTextUtility,
  type FormulaConfig,
} from "@/lib/universalEngine";

describe("KrobProm 1,000 Tools Catalog & Universal Engine", () => {
  it("contains exactly 1,000 unique tools (200 flagship + 400 student + 400 work)", () => {
    expect(STUDENT_TOOLS).toHaveLength(400);
    expect(WORK_TOOLS).toHaveLength(400);
    expect(UNIVERSAL_TOOLS).toHaveLength(800);
    expect(TOOLS).toHaveLength(1000);

    const uniqueSlugs = new Set(TOOLS.map((t) => t.slug));
    const uniqueIds = new Set(TOOLS.map((t) => t.id));
    expect(uniqueSlugs.size).toBe(1000);
    expect(uniqueIds.size).toBe(1000);
  });

  it("has zero slug overlap between universal tools and static tool directories", () => {
    const toolsDir = path.join(process.cwd(), "src", "app", "tools");
    const entries = fs.readdirSync(toolsDir, { withFileTypes: true });
    const staticDirs = entries
      .filter((e) => e.isDirectory() && e.name !== "[slug]")
      .map((e) => e.name);

    expect(staticDirs.length).toBe(200);
    for (const dir of staticDirs) {
      expect(UNIVERSAL_SLUGS_SET.has(dir)).toBe(false);
    }
  });

  it("executes every single one of the 800 universal tools cleanly without NaN or empty output", () => {
    for (const spec of UNIVERSAL_TOOLS) {
      const cfg = spec.config;
      if (cfg.kind === "formula") {
        const defaults: Record<string, number> = {};
        for (const f of cfg.fields) defaults[f.id] = f.defaultValue;
        const outputs = evaluateFormula(cfg, defaults);
        expect(outputs.length).toBeGreaterThanOrEqual(3);
        for (const out of outputs) {
          expect(out.value.length).toBeGreaterThan(0);
          expect(out.value).not.toContain("NaN");
          expect(out.value).not.toContain("Infinity");
        }
      } else if (cfg.kind === "converter") {
        expect(cfg.units.length).toBeGreaterThanOrEqual(2);
        const val = convertUnitValue(
          cfg,
          cfg.defaultValue,
          cfg.defaultFrom,
          cfg.defaultTo
        );
        expect(Number.isFinite(val)).toBe(true);
      } else if (cfg.kind === "template") {
        const defaults: Record<string, string> = {};
        for (const f of cfg.fields) defaults[f.id] = f.defaultValue;
        const rendered = renderTemplateBody(cfg.templateBody, defaults);
        expect(rendered.trim().length).toBeGreaterThan(20);
        // Regression: no unresolved {{key}} or [กรอก...] placeholders when defaults are used
        expect(rendered).not.toMatch(/\{\{\w+\}\}/);
        expect(rendered).not.toContain("[กรอก");
      } else if (cfg.kind === "checklist") {
        const totalItems = cfg.groups.reduce((sum, g) => sum + g.items.length, 0);
        expect(totalItems).toBeGreaterThanOrEqual(4);
      } else if (cfg.kind === "scorecard") {
        const scores: Record<string, number> = {};
        for (const c of cfg.criteria) scores[c.id] = 4;
        const res = evaluateScorecard(cfg, scores);
        expect(Number.isFinite(res.pct)).toBe(true);
        expect(res.pct).toBeGreaterThan(0);
        expect(res.advice.length).toBeGreaterThan(5);
      } else if (cfg.kind === "text-utility") {
        const out = runTextUtility(cfg.mode, cfg.sampleInput);
        expect(out.trim().length).toBeGreaterThan(5);
      }
    }
  });

  it("has zero confusing dummy multiplier/divisor fields across all 800 universal tools", () => {
    for (const spec of UNIVERSAL_TOOLS) {
      if (spec.config.kind !== "formula") continue;
      for (const f of spec.config.fields) {
        expect(f.label).not.toBe("ตัวคูณ");
        expect(f.label).not.toBe("ตัวหาร");
        expect(f.label).not.toBe("ตัวคูณร้อยละ");
        expect(f.label).not.toBe("ตัวคูณพัน");
        expect(f.label).not.toBe("ตัวหาร VAT");
      }
    }
  });

  it("handles zero, negative, divide-by-zero, NaN, and overflow safely across formula kernels", () => {
    const ratioCfg: FormulaConfig = {
      kind: "formula",
      kernel: "ratio_pct",
      formulaText: "a / b",
      fields: [
        { id: "a", label: "A", defaultValue: 50 },
        { id: "b", label: "B", defaultValue: 100 },
      ],
      resultUnit: "คะแนน",
    };
    const ratioZero = evaluateFormula(ratioCfg, { a: 50, b: 0 });
    expect(ratioZero[0].value).toContain("มากกว่า 0");
    expect(ratioZero[0].value).not.toContain("NaN");

    const sciCfg: FormulaConfig = {
      kind: "formula",
      kernel: "science_law",
      formulaText: "a^0.5 / c",
      fields: [
        { id: "a", label: "A", defaultValue: 4 },
        { id: "c", label: "C", defaultValue: 2 },
      ],
      params: { k: 1, pa: 0.5, pb: 0, pc: 1 },
      resultUnit: "หน่วย",
    };
    const sciDivZero = evaluateFormula(sciCfg, { a: 4, c: 0 });
    expect(sciDivZero[0].value).toContain("มากกว่า 0");
    const sciNegRoot = evaluateFormula(sciCfg, { a: -4, c: 2 });
    expect(sciNegRoot[0].value).toContain("นอกขอบเขต");

    const rateCfg: FormulaConfig = {
      kind: "formula",
      kernel: "rate_time",
      formulaText: "total / rate",
      fields: [
        { id: "a", label: "Total", unit: "กม.", defaultValue: 120 },
        { id: "b", label: "Rate", unit: "กม./ชม.", defaultValue: 60 },
        { id: "c", label: "Days", unit: "วัน", defaultValue: 2 },
      ],
      resultUnit: "ชั่วโมง",
    };
    const rateZero = evaluateFormula(rateCfg, { a: 120, b: 0, c: 2 });
    expect(rateZero[0].value).toContain("มากกว่า 0");

    const bepCfg: FormulaConfig = {
      kind: "formula",
      kernel: "break_even",
      formulaText: "FC / (P - VC)",
      fields: [
        { id: "fc", label: "FC", defaultValue: 10000 },
        { id: "p", label: "P", defaultValue: 100 },
        { id: "vc", label: "VC", defaultValue: 60 },
      ],
    };
    const bepZeroPrice = evaluateFormula(bepCfg, { fc: 10000, p: 0, vc: 60 });
    expect(bepZeroPrice[0].value).toContain("มากกว่า 0");
    expect(bepZeroPrice[2].value).not.toContain("-379");

    const compoundCfg: FormulaConfig = {
      kind: "formula",
      kernel: "compound_growth",
      formulaText: "FV",
      fields: [
        { id: "p", label: "P", defaultValue: 10000 },
        { id: "m", label: "M", defaultValue: 0 },
        { id: "r", label: "R", defaultValue: 5 },
        { id: "y", label: "Y", defaultValue: 1 },
      ],
    };
    const compZeroYr = evaluateFormula(compoundCfg, { p: 10000, m: 500, r: 5, y: 0 });
    expect(compZeroYr[0].value).toBe("10,000 บาท");
    const compOverflow = evaluateFormula(compoundCfg, { p: 1e10, m: 0, r: 100000, y: 500 });
    expect(compOverflow[0].value).toContain("เกินขอบเขต");
  });

  it("verifies regression fixes on specific student and work formulas", () => {
    // 1. Weighted exam uses actual 20/30/20/30 weights -> 80.20 (not equal avg 81.25)
    const weightedExam = getUniversalToolBySlug("stu-math-weighted-exam");
    expect(weightedExam?.config.kind).toBe("formula");
    if (weightedExam?.config.kind === "formula") {
      const out = evaluateFormula(weightedExam.config, { f0: 85, f1: 74, f2: 88, f3: 78 });
      expect(out[0].value).toBe("80.2 คะแนน");
    }

    // 2. Simple interest I = P * (r/100) * t
    const simpleInt = getUniversalToolBySlug("stu-math-simple-interest");
    expect(simpleInt?.config.kind).toBe("formula");
    if (simpleInt?.config.kind === "formula") {
      const out = evaluateFormula(simpleInt.config, { f0: 20000, f1: 5, f2: 3 });
      expect(out[0].value).toBe("3,000 บาท");
    }

    // 3. Tuition calculator sums baht components (not credits + baht)
    const tuition = getUniversalToolBySlug("stu-math-credit-tuition");
    expect(tuition?.config.kind).toBe("formula");
    if (tuition?.config.kind === "formula") {
      const out = evaluateFormula(tuition.config, { f0: 9000, f1: 3500, f2: 500 });
      expect(out[0].value).toBe("13,000 บาท");
    }

    // 4. Attendance quota secondary output uses "คาบ" instead of hardcoded "บาท"
    const attendance = getUniversalToolBySlug("stu-math-attendance-quota");
    expect(attendance?.config.kind).toBe("formula");
    if (attendance?.config.kind === "formula") {
      const out = evaluateFormula(attendance.config, { f0: 15, f1: 20, f2: 0 });
      expect(out[0].value).toBe("12 คาบ");
      expect(out[1].value).toBe("3 คาบ");
      expect(out[1].value).not.toContain("บาท");
    }

    // 5. IELTS & SAT use real exam scales (not 0-100 with default 70)
    const ielts = getUniversalToolBySlug("stu-tcas-ielts-band");
    expect(ielts?.config.kind).toBe("formula");
    if (ielts?.config.kind === "formula") {
      expect(ielts.config.fields[0].max).toBe(9);
      expect(ielts.config.fields[0].defaultValue).toBeLessThanOrEqual(9);
    }

    const sat = getUniversalToolBySlug("stu-tcas-inter-sat");
    expect(sat?.config.kind).toBe("formula");
    if (sat?.config.kind === "formula") {
      const out = evaluateFormula(sat.config, { p0: 700, p1: 650 });
      expect(out[0].value).toBe("1,350 คะแนน");
    }

    // 6. VAT extract uses single field (10,700 / 1.07 = 10,000)
    const vatExtract = getUniversalToolBySlug("wrk-fin-vat-extract");
    expect(vatExtract?.config.kind).toBe("formula");
    if (vatExtract?.config.kind === "formula") {
      expect(vatExtract.config.fields).toHaveLength(1);
      const out = evaluateFormula(vatExtract.config, { f0: 10700 });
      expect(out[0].value).toBe("10,000 บาท");
    }

    // 7. Non-monetary energy_cost tool (sprint capacity) does NOT show "บาท/ปี"
    const sprint = getUniversalToolBySlug("wrk-ops-sprint-capacity");
    expect(sprint?.config.kind).toBe("formula");
    if (sprint?.config.kind === "formula") {
      const out = evaluateFormula(sprint.config, { f0: 5, f1: 10, f2: 6 });
      expect(out[0].value).toBe("300 ชั่วโมง");
      expect(out[2].value).not.toContain("บาท");
    }
  });

  it("handles converter and scorecard edge cases accurately", () => {
    const temp = getUniversalToolBySlug("wrk-conv-temp-office");
    expect(temp?.config.kind).toBe("converter");
    if (temp?.config.kind === "converter") {
      expect(convertUnitValue(temp.config, 0, "c", "f")).toBeCloseTo(32, 5);
      expect(convertUnitValue(temp.config, -40, "c", "f")).toBeCloseTo(-40, 5);
      expect(convertUnitValue(temp.config, 77, "f", "c")).toBeCloseTo(25, 5);
      expect(convertUnitValue(temp.config, Number.NaN, "c", "f")).toBe(0);
    }

    const sc = getUniversalToolBySlug("wrk-sc-burnout-work");
    expect(sc?.disclaimer).toBeTruthy();
    expect(sc?.config.kind).toBe("scorecard");
    if (sc?.config.kind === "scorecard") {
      const res = evaluateScorecard(sc.config, { c0: Number.NaN, c1: 99, c2: -5 });
      expect(Number.isFinite(res.pct)).toBe(true);
      expect(res.pct).toBeGreaterThanOrEqual(20);
      expect(res.pct).toBeLessThanOrEqual(100);
    }
  });

  it("ensures FX, finance, and health universal tools carry disclaimers", () => {
    const fxTool = getUniversalToolBySlug("wrk-conv-thb-usd");
    const goldTool = getUniversalToolBySlug("wrk-conv-gold-weight");
    const waterTool = getUniversalToolBySlug("wrk-conv-water-intake");
    const sleepStu = getUniversalToolBySlug("stu-sc-sleep-study");
    const taxChk = getUniversalToolBySlug("wrk-chk-yearend-tax-plan");
    expect(fxTool?.disclaimer).toBeTruthy();
    expect(goldTool?.disclaimer).toBeTruthy();
    expect(waterTool?.disclaimer).toBeTruthy();
    expect(sleepStu?.disclaimer).toBeTruthy();
    expect(taxChk?.disclaimer).toBeTruthy();
  });
});

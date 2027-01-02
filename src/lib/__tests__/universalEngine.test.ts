import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TOOLS } from "@/data/tools";
import {
  STUDENT_TOOLS,
  UNIVERSAL_SLUGS_SET,
  UNIVERSAL_TOOLS,
  WORK_TOOLS,
} from "@/data/catalog1000";
import {
  convertUnitValue,
  evaluateFormula,
  evaluateScorecard,
  renderTemplateBody,
  runTextUtility,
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
});

import { describe, expect, it } from "vitest";
import {
  calculateDescriptiveStats,
  calculateMolarMass,
  calculateReadingTime,
  calculateZScore,
  convertSciUnit,
  formatIeeeAndVancouver,
  matrixDeterminant,
  matrixMultiply,
  matrixTranspose,
  parseNumberSeries,
  solveOhmsLaw,
  solveQuadratic,
  splitIntoGroups,
} from "./studentWave13Calc";

describe("studentWave13Calc", () => {
  it("calculates Z-Score and normal percentile", () => {
    const res = calculateZScore(85, 70, 10);
    expect(res.valid).toBe(true);
    expect(res.zScore).toBe(1.5);
    expect(res.percentile).toBeCloseTo(93.32, 1);
  });

  it("solves quadratic equations for real and complex roots", () => {
    const real = solveQuadratic(1, -5, 6);
    expect(real.rootType).toBe("two_real");
    expect(real.rootsText).toEqual(["3", "2"]);

    const complex = solveQuadratic(1, 0, 4);
    expect(complex.rootType).toBe("complex");
    expect(complex.rootsText[0]).toContain("2i");
  });

  it("solves Ohm's Law from any 2 known values", () => {
    const res = solveOhmsLaw({ voltage: 12, resistance: 4 });
    expect(res.valid).toBe(true);
    expect(res.current).toBe(3);
    expect(res.power).toBe(36);
  });

  it("parses chemical formulas including parentheses for molar mass", () => {
    const water = calculateMolarMass("H2O");
    expect(water.valid).toBe(true);
    expect(water.molarMass).toBeCloseTo(18.015, 2);

    const caoh2 = calculateMolarMass("Ca(OH)2");
    expect(caoh2.valid).toBe(true);
    expect(caoh2.molarMass).toBeCloseTo(74.092, 2);
  });

  it("converts scientific units accurately", () => {
    expect(convertSciUnit("temperature", 100, "C", "F")).toBe(212);
    expect(convertSciUnit("temperature", 0, "C", "K")).toBe(273.15);
    expect(convertSciUnit("pressure", 1, "atm", "Pa")).toBeCloseTo(101325, 0);
    expect(convertSciUnit("speed", 36, "km/h", "m/s")).toBeCloseTo(10, 4);
  });

  it("splits student names into balanced groups deterministically", () => {
    const groups = splitIntoGroups(["A", "B", "C", "D", "E"], 2, 42);
    expect(groups).toHaveLength(2);
    expect(groups[0].length + groups[1].length).toBe(5);
  });

  it("calculates reading/speaking time and IEEE/Vancouver citations", () => {
    const rt = calculateReadingTime("การทดสอบการอ่านบทความภาษาไทยและ English text");
    expect(rt.wordCount).toBeGreaterThan(0);

    const cit = formatIeeeAndVancouver({
      authors: "S. Somchai",
      title: "Thai Utility Web App",
      source: "IEEE Access",
      year: "2027",
      volume: "15",
      pages: "100-110",
    });
    expect(cit.ieee).toContain("[1]");
    expect(cit.vancouver).toContain("1.");
  });

  it("computes matrix determinant, transpose, multiplication, and descriptive stats", () => {
    expect(matrixDeterminant([[1, 2], [3, 4]])).toBe(-2);
    expect(matrixTranspose([[1, 2], [3, 4]])).toEqual([[1, 3], [2, 4]]);
    expect(matrixMultiply([[1, 2], [3, 4]], [[2, 0], [1, 2]])).toEqual([[4, 4], [10, 8]]);

    const stats = calculateDescriptiveStats(parseNumberSeries("10, 20, 20, 30, 40"));
    expect(stats.mean).toBe(24);
    expect(stats.median).toBe(20);
    expect(stats.modes).toEqual([20]);
    expect(stats.sampleSd).toBeCloseTo(11.4018, 3);
  });
});

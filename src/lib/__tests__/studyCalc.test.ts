import { describe, expect, it } from "vitest";
import {
  calculateAttendanceQuota,
  calculateGpa,
  calculateRequiredNextTermGpa,
} from "@/lib/studyCalc";

describe("studyCalc utility", () => {
  describe("calculateGpa", () => {
    it("calculates term GPA and cumulative GPAX accurately", () => {
      const res = calculateGpa(
        [
          { credits: 3, grade: "A" }, // 12.0
          { credits: 3, grade: "B+" }, // 10.5
          { credits: 3, grade: "B" }, // 9.0
        ],
        3.0,
        30
      );

      // Term: 31.5 / 9 = 3.50
      // Cumulative: (90 + 31.5) / 39 = 121.5 / 39 = 3.11538...
      expect(res.termCredits).toBe(9);
      expect(res.termGpa).toBeCloseTo(3.5, 4);
      expect(res.cumulativeCredits).toBe(39);
      expect(res.cumulativeGpax).toBeCloseTo(121.5 / 39, 4);
    });
  });

  describe("calculateRequiredNextTermGpa", () => {
    it("identifies achievable vs impossible (> 4.00) target GPAX", () => {
      // Current 3.00 (30 cr), target 3.20 with 15 cr -> need (3.2*45 - 90)/15 = 54/15 = 3.60 (achievable)
      const ok = calculateRequiredNextTermGpa(3.0, 30, 3.2, 15);
      expect(ok.achievable).toBe(true);
      expect(ok.requiredGpa).toBeCloseTo(3.6, 4);

      // Current 2.50 (60 cr), target 3.50 with 15 cr -> need (3.5*75 - 150)/15 = 112.5/15 = 7.50 (impossible)
      const impossible = calculateRequiredNextTermGpa(2.5, 60, 3.5, 15);
      expect(impossible.achievable).toBe(false);
      expect(impossible.requiredGpa).toBeGreaterThan(4.0);
    });
  });

  describe("calculateAttendanceQuota (80% rule)", () => {
    it("classifies safe, warning, and fail-ms states accurately", () => {
      // 15 classes -> minRequired = 12, maxAllowedAbsences = 3
      const safe = calculateAttendanceQuota(15, 1);
      expect(safe.minRequired).toBe(12);
      expect(safe.maxAllowedAbsences).toBe(3);
      expect(safe.remainingAbsences).toBe(2);
      expect(safe.status).toBe("safe");

      const warn = calculateAttendanceQuota(15, 3);
      expect(warn.remainingAbsences).toBe(0);
      expect(warn.status).toBe("warning");

      const fail = calculateAttendanceQuota(15, 4);
      expect(fail.remainingAbsences).toBe(-1);
      expect(fail.status).toBe("fail-ms");
    });
  });
});

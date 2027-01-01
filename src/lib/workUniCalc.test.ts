import { describe, expect, it } from "vitest";
import {
  calculateGovPension,
  calculateLikertStats,
  calculateProbationDates,
  calculateSampleSize,
  calculateStudentLoanSchedule,
  calculateVat7,
  calculateWaterBill,
  compareJobOffers,
} from "./workUniCalc";

describe("workUniCalc — Wave 11 Pure Working Adult & University Utilities", () => {
  it("91. calculateStudentLoanSchedule: 100,000 THB 15-year plan sums principal to exact 100,000", () => {
    const res = calculateStudentLoanSchedule(100000, 15, 1);
    expect(res.rows).toHaveLength(15);
    expect(res.totalPrincipal).toBe(100000);
    expect(res.rows[0].principalDue).toBe(1500);
    expect(res.rows[14].remainingPrincipalAfter).toBe(0);
    expect(res.totalInterest).toBeGreaterThan(0);

    const plan5 = calculateStudentLoanSchedule(50000, 5, 1);
    expect(plan5.rows).toHaveLength(5);
    expect(plan5.totalPrincipal).toBe(50000);
  });

  it("92. calculateSampleSize: Yamane N=1000 e=0.05 = 286, Cochran 95% e=0.05 = 385", () => {
    const yamane = calculateSampleSize("yamane", 1000, 0.05, 95, 100);
    expect(yamane.baseSampleSize).toBe(286);
    expect(yamane.adjustedSampleSize).toBe(286);

    const yamaneAdj = calculateSampleSize("yamane", 1000, 0.05, 95, 80);
    expect(yamaneAdj.adjustedSampleSize).toBe(Math.ceil(286 / 0.8));

    const cochran = calculateSampleSize("cochran", 0, 0.05, 95, 100);
    expect(cochran.baseSampleSize).toBe(385);
  });

  it("93. calculateGovPension: normal vs GPF capped at 70%", () => {
    const normal = calculateGovPension(false, 60000, 55000, 30, 7);
    // 30y 7m -> rounds to 31y
    expect(normal.effectiveYears).toBe(31);
    expect(normal.gratuityLumpSum).toBe(60000 * 31);
    expect(normal.monthlyPension).toBe(37200);
    expect(normal.survivorGratuity30x).toBe(37200 * 30);

    // GPF 40 years -> 40/50 = 80%, must cap at 70% of 50,000 = 35,000
    const gpfCapped = calculateGovPension(true, 55000, 50000, 40, 0);
    expect(gpfCapped.isCappedAt70Pct).toBe(true);
    expect(gpfCapped.monthlyPension).toBe(35000);
  });

  it("94. calculateVat7: add-vat 100 -> 107 & extract-vat 107 -> 100 + 7", () => {
    const add = calculateVat7(100, "add-vat", 7);
    expect(add.priceBeforeVat).toBe(100);
    expect(add.vatAmount).toBe(7);
    expect(add.totalWithVat).toBe(107);

    const ext = calculateVat7(107, "extract-vat", 7);
    expect(ext.priceBeforeVat).toBe(100);
    expect(ext.vatAmount).toBe(7);
    expect(ext.totalWithVat).toBe(107);
  });

  it("95. calculateWaterBill: progressive tiers for MWA & PWA", () => {
    const mwa = calculateWaterBill(20, "mwa");
    // 20 * 8.5 = 170 + 25 service = 195 + 7% VAT (13.65) = 208.65
    expect(mwa.waterCharge).toBe(170);
    expect(mwa.totalBill).toBe(208.65);

    const pwa = calculateWaterBill(15, "pwa");
    // 10 * 10.2 + 5 * 16 = 182 + 30 = 212 + 7% VAT (14.84) = 226.84
    expect(pwa.waterCharge).toBe(182);
    expect(pwa.totalBill).toBe(226.84);
  });

  it("96. calculateProbationDates: exact UTC-safe 119d/120d & 1-year date", () => {
    const res = calculateProbationDates("2027-01-01", 119);
    expect(res.valid).toBe(true);
    expect(res.day119Iso).toBe("2027-04-29");
    expect(res.day120Iso).toBe("2027-04-30");
    expect(res.oneYearIso).toBe("2028-01-01");
  });

  it("97. compareJobOffers: annual package diff & percentage increase", () => {
    const res = compareJobOffers(
      { monthlySalary: 30000, bonusMonths: 2, monthlyAllowance: 0, monthlyCommuteCost: 2000 },
      { monthlySalary: 40000, bonusMonths: 1, monthlyAllowance: 2000, monthlyCommuteCost: 3000 }
    );
    // Current: 360k + 60k - 24k = 396k
    // New: 480k + 40k + 24k - 36k = 508k
    expect(res.currentAnnualNet).toBe(396000);
    expect(res.newAnnualNet).toBe(508000);
    expect(res.annualDiff).toBe(112000);
    expect(res.isNewBetter).toBe(true);
  });

  it("98. calculateLikertStats: mean, S.D. & Thai 5-level interpretation", () => {
    const res = calculateLikertStats([5, 5, 4, 4, 5]);
    expect(res.count).toBe(5);
    expect(res.mean).toBe(4.6);
    expect(res.sdSample).toBeCloseTo(0.55, 2);
    expect(res.interpretation).toContain("มากที่สุด");
  });
});

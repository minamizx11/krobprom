import { describe, expect, it } from "vitest";
import { calculateCarLoan, calculateHomeLoan } from "@/lib/loanCalc";

describe("loanCalc utility", () => {
  describe("calculateHomeLoan", () => {
    it("handles 0% interest cleanly without division by zero", () => {
      const res = calculateHomeLoan({
        principal: 1_200_000,
        years: 10,
        rateYear1To3: 0,
        rateYear4Plus: 0,
        extraMonthlyPayment: 0,
      });

      expect(res.regularMonthlyPayment).toBeCloseTo(10_000, 4);
      expect(res.regularTotalInterest).toBeCloseTo(0, 4);
      expect(res.regularMonths).toBe(120);
    });

    it("reduces total interest and payoff months when adding extra monthly payment", () => {
      const res = calculateHomeLoan({
        principal: 3_000_000,
        years: 30,
        rateYear1To3: 3.2,
        rateYear4Plus: 5.5,
        extraMonthlyPayment: 5_000,
      });

      expect(res.regularMonthlyPayment).toBeGreaterThan(0);
      expect(res.extraTotalInterest).toBeLessThan(res.regularTotalInterest);
      expect(res.extraMonths).toBeLessThan(res.regularMonths);
      expect(res.interestSaved).toBeGreaterThan(100_000);
      expect(res.monthsSaved).toBeGreaterThan(12);
    });
  });

  describe("calculateCarLoan", () => {
    it("calculates VAT 7% and converts 3% Flat Rate to ~5.5%-6.0% Effective Annual Rate", () => {
      const res = calculateCarLoan({
        carPrice: 800_000,
        downPayment: 200_000,
        flatRatePerYear: 3.0,
        months: 60,
      });

      // Financed = 600,000, 5 years @ 3% flat -> interest = 90,000
      // Monthly before VAT = 690,000 / 60 = 11,500
      expect(res.financedAmount).toBe(600_000);
      expect(res.totalInterest).toBeCloseTo(90_000, 4);
      expect(res.monthlyBeforeVat).toBeCloseTo(11_500, 4);
      expect(res.monthlyVat).toBeCloseTo(805, 4);
      expect(res.monthlyWithVat).toBeCloseTo(12_305, 4);

      // 3% flat over 60 months is ~5.64% effective APR
      expect(res.effectiveAnnualRate).toBeGreaterThan(5.4);
      expect(res.effectiveAnnualRate).toBeLessThan(6.0);
    });
  });
});

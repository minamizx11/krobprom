import { describe, expect, it } from "vitest";
import {
  calculateBudget503020,
  calculateCondoFee,
  calculateCreditCardPayoff,
  calculateDca,
  calculateDividend,
  calculateFxFee,
  calculateGoldPrice,
  calculateInstallment,
  calculateRefinance,
  calculateRetirement,
  convertToGoldBaht,
} from "./financeProCalc";

describe("financeProCalc — Wave 7 Pure Financial Utilities", () => {
  it("51. calculateCreditCardPayoff: normal payoff & infinite-loop guard when payment <= interest", () => {
    // 50,000 THB @ 16% -> first month interest = 666.67 THB
    const fail = calculateCreditCardPayoff(50000, 16, 600);
    expect(fail.canPayOff).toBe(false);
    expect(fail.firstMonthInterest).toBeCloseTo(666.67, 1);

    const ok = calculateCreditCardPayoff(50000, 16, 5000);
    expect(ok.canPayOff).toBe(true);
    expect(ok.months).toBeGreaterThan(10);
    expect(ok.months).toBeLessThan(13);
    expect(ok.totalInterest).toBeGreaterThan(3500);
    expect(ok.interestSavedVsMin).toBeGreaterThan(0);

    // 0% edge case
    const zeroRate = calculateCreditCardPayoff(10000, 0, 2500);
    expect(zeroRate.canPayOff).toBe(true);
    expect(zeroRate.months).toBe(4);
    expect(zeroRate.totalInterest).toBe(0);
  });

  it("52. calculateRefinance: worthwhile vs not worthwhile due to high fees", () => {
    const good = calculateRefinance(3000000, 20, 5.5, 3.2, 35000);
    expect(good.newMonthlyPayment).toBeLessThan(good.oldMonthlyPayment);
    expect(good.first3YearsInterestSaved).toBeGreaterThan(150000);
    expect(good.isWorthwhile3Years).toBe(true);
    expect(good.breakEvenMonths).not.toBeNull();
    expect(good.breakEvenMonths!).toBeLessThan(12);

    // Tiny rate drop with huge fee -> not worthwhile in 3 years
    const bad = calculateRefinance(1000000, 10, 4.0, 3.8, 50000);
    expect(bad.isWorthwhile3Years).toBe(false);
    expect(bad.netSavings3Years).toBeLessThan(0);
  });

  it("53. calculateRetirement: inflation adjustment & required monthly saving", () => {
    const res = calculateRetirement(30, 60, 85, 25000, 3, 6, 200000);
    expect(res.yearsToRetire).toBe(30);
    expect(res.yearsInRetirement).toBe(25);
    // 25,000 * (1.03)^30 ≈ 60,681.56
    expect(res.monthlyExpenseAtRetire).toBeCloseTo(60681.56, 0);
    expect(res.targetNestEgg).toBeGreaterThan(18_000_000);
    expect(res.requiredMonthlySaving).toBeGreaterThan(10000);

    // 0% return edge case
    const zeroRet = calculateRetirement(40, 50, 70, 20000, 0, 0, 0);
    expect(zeroRet.targetNestEgg).toBe(4_800_000);
    expect(zeroRet.requiredMonthlySaving).toBe(40000);
  });

  it("54. calculateDividend: WHT 10%, yield, and 20% corporate tax credit", () => {
    const res = calculateDividend(10000, 50, 2.5, 10, 20);
    expect(res.totalCost).toBe(500000);
    expect(res.grossDividend).toBe(25000);
    expect(res.whtAmount).toBe(2500);
    expect(res.netDividend).toBe(22500);
    expect(res.grossYieldPct).toBe(5);
    expect(res.netYieldPct).toBe(4.5);
    // 25,000 * (0.20 / 0.80) = 6,250
    expect(res.taxCredit).toBe(6250);
    expect(res.assessableIncomeWithCredit).toBe(31250);
  });

  it("55. calculateDca: monthly compounding & 0% return edge case", () => {
    const res = calculateDca(5000, 10, 8, 50000);
    expect(res.totalPrincipal).toBe(650000);
    expect(res.finalValue).toBeGreaterThan(1_000_000);
    expect(res.yearlyBreakdown).toHaveLength(10);
    expect(res.yearlyBreakdown[9].portfolioValue).toBe(res.finalValue);

    const zero = calculateDca(1000, 5, 0, 0);
    expect(zero.totalPrincipal).toBe(60000);
    expect(zero.finalValue).toBe(60000);
    expect(zero.totalProfit).toBe(0);
  });

  it("56. calculateInstallment: 0% vs 0.74%/mo flat rate", () => {
    const res = calculateInstallment(30000, 10, 0.74);
    expect(res.zeroPercentMonthly).toBe(3000);
    expect(res.totalInterest).toBe(2220);
    expect(res.totalPayment).toBe(32220);
    expect(res.flatRateMonthly).toBe(3222);
    expect(res.approxAnnualFlatPct).toBeCloseTo(8.88, 2);
  });

  it("57. calculateGoldPrice & convertToGoldBaht: salung / gram conversions & break-even", () => {
    expect(convertToGoldBaht(1, "salung", "ornament")).toBe(0.25);
    expect(convertToGoldBaht(15.244, "gram", "bullion")).toBeCloseTo(1, 5);
    expect(convertToGoldBaht(15.16, "gram", "ornament")).toBeCloseTo(1, 5);

    const gold = calculateGoldPrice(0.25, 44000, 43900, 800);
    // 0.25 * 44000 = 11000, making fee = 0.25 * 800 = 200 -> total 11200
    expect(gold.goldValue).toBe(11000);
    expect(gold.totalMakingFee).toBe(200);
    expect(gold.totalBuyCost).toBe(11200);
    // Break-even buyback per baht = 44800, needs +900 rise over 43900
    expect(gold.breakEvenBuybackPerBaht).toBe(44800);
    expect(gold.requiredRisePerBaht).toBe(900);
  });

  it("58. calculateFxFee: JPY credit card 2.5% vs travel card 0%", () => {
    const res = calculateFxFee(100000, 0.23, 2.5);
    expect(res.travelCardThb).toBe(23000);
    expect(res.creditCardThb).toBe(23575);
    expect(res.fxFeeThb).toBe(575);
  });

  it("59. calculateCondoFee: monthly, annual, sinking fund, transfer day total", () => {
    const res = calculateCondoFee(35, 55, 500, 12);
    expect(res.monthlyFee).toBe(1925);
    expect(res.annualFee).toBe(23100);
    expect(res.sinkingFundTotal).toBe(17500);
    expect(res.transferDayTotal).toBe(40600);
  });

  it("60. calculateBudget503020: default split & invalid total detection", () => {
    const valid = calculateBudget503020(40000);
    expect(valid.isValidTotal).toBe(true);
    expect(valid.needsAmount).toBe(20000);
    expect(valid.wantsAmount).toBe(12000);
    expect(valid.savingsAmount).toBe(8000);

    const invalid = calculateBudget503020(40000, 60, 30, 20);
    expect(invalid.totalPct).toBe(110);
    expect(invalid.isValidTotal).toBe(false);
  });
});

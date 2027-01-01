import { describe, expect, it } from "vitest";
import { calculateThaiTax } from "@/lib/thaiTaxCalc";

describe("thaiTaxCalc utility", () => {
  it("exempts net income <= 150,000 THB from tax", () => {
    // Annual income 300,000 -> expense 100,000 (capped), personal 60,000 -> net 140,000 <= 150,000
    const res = calculateThaiTax({ annualIncome: 300_000 });
    expect(res.expenseDeduction).toBe(100_000);
    expect(res.personalAllowance).toBe(60_000);
    expect(res.netIncome).toBe(140_000);
    expect(res.totalTax).toBe(0);
    expect(res.marginalRate).toBe(0);
  });

  it("caps 40(1) expense deduction at 50% or 100,000 THB", () => {
    const low = calculateThaiTax({ annualIncome: 120_000 });
    expect(low.expenseDeduction).toBe(60_000);

    const high = calculateThaiTax({ annualIncome: 800_000 });
    expect(high.expenseDeduction).toBe(100_000);
  });

  it("computes progressive brackets across 5%, 10%, and 15%", () => {
    // Annual income 760,000 -> expense 100,000, personal 60,000 -> net 600,000
    // 0-150k: 0
    // 150k-300k: 150,000 * 5% = 7,500
    // 300k-500k: 200,000 * 10% = 20,000
    // 500k-600k: 100,000 * 15% = 15,000
    // Total = 42,500
    const res = calculateThaiTax({ annualIncome: 760_000 });
    expect(res.netIncome).toBe(600_000);
    expect(res.totalTax).toBe(42_500);
    expect(res.marginalRate).toBe(15);
  });

  it("computes tax refund when withheldTax exceeds totalTax and caps insurance deductions", () => {
    const res = calculateThaiTax({
      annualIncome: 500_000,
      socialSecurity: 9_000,
      lifeInsurance: 90_000,
      healthInsurance: 30_000, // capped to 25k, then total life+health capped to 100k
      withheldTax: 12_000,
    });
    // expense 100k, personal 60k, sso 9k, insurance 100k -> total ded 169k -> net 231,000
    // tax = (231,000 - 150,000) * 5% = 4,050
    expect(res.insuranceDeduction).toBe(100_000);
    expect(res.netIncome).toBe(231_000);
    expect(res.totalTax).toBe(4_050);
    expect(res.taxDue).toBe(0);
    expect(res.taxRefund).toBe(7_950);
  });
});
